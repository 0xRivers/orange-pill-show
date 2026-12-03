/* global process */
import { URL } from "node:url";
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { runInNewContext } from "node:vm";
import {
  statuses,
  parseBacklog,
  gitUpdates,
  renderDashboard,
  build,
  validatePublicText,
} from "./build-public-backlog.mjs";
const description = "A public description long enough to validate the ticket.";
const source = `Last reviewed: 3 December 2026
| 0. Genesis | 🟠 In progress |
| ID | Stage | Title | Status | Priority | Depends on |
|---|---|---|---|---|---|
| OPS-01 | 0 | Foundation | 🟢 Done | P3 | |
| OPS-06 | 0 | Dashboard | 🟠 In progress | P1 | OPS-01 |`;
const descriptions = { "OPS-01": description, "OPS-06": description };
test("parses authoritative OPS rows and explicit priority", () => {
  const backlog = parseBacklog(source, descriptions);
  assert.equal(backlog.tickets.length, 2);
  assert.equal(
    parseBacklog(source.replace("| ID |", "| ID      |"), descriptions).tickets
      .length,
    2,
  );
  assert.deepEqual(backlog.tickets[1].dependencies, ["OPS-01"]);
  assert.equal(backlog.tickets[1].priority, "P1");
});
test("rejects duplicate IDs, malformed rows, invalid priorities, stages and statuses", () => {
  for (const invalid of [
    source + "\n| OPS-01 | 0 | Again | 🟢 Done | P3 | |",
    source.replace("P1", "P0"),
    source.replace("🟢 Done", "Unknown"),
    source.replace("| OPS-06 | 0", "| OPS-06 | 4"),
    source.replace("Dashboard |", "Dashboard | extra |"),
    source.replace("Last reviewed:", "Reviewed:"),
  ])
    assert.throws(() => parseBacklog(invalid, descriptions));
});
test("rejects unknown, self, cyclic and malformed dependencies", () => {
  for (const invalid of [
    source.replace("P1 | OPS-01", "P1 | OPS-99"),
    source.replace("P1 | OPS-01", "P1 | OPS-06"),
    source.replace("P3 | |", "P3 | OPS-06 |"),
    source.replace("P1 | OPS-01", "P1 | OPS-01 garbage"),
  ])
    assert.throws(() => parseBacklog(invalid, descriptions));
});
test("requires complete, public-only description mapping", () => {
  for (const invalid of [
    {},
    { ...descriptions, "OPS-99": description },
    { ...descriptions, "OPS-06": "tiny" },
  ])
    assert.throws(() => parseBacklog(source, invalid));
  for (const value of [
    "nsec1testsecret",
    "github_pat_example",
    "person@example.com",
    "/home/private/file",
    "192.0.2.1",
  ])
    assert.throws(() => validatePublicText(value));
});
test("escapes untrusted text, provides fallback dates and static accessible content", () => {
  const backlog = parseBacklog(
    source.replace("Dashboard", "<script>alert(1)</script>"),
    descriptions,
  );
  const html = renderDashboard(backlog, new Map(), "", "");
  assert.ok(html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
  assert.ok(!html.includes("<script>alert(1)</script>"));
  assert.ok(html.includes("Not yet recorded"));
  assert.ok(html.includes('href="#OPS-01"'));
  assert.ok(html.includes("<noscript>"));
  assert.ok(!/BitcoinWalk|BW-\d/.test(html));
});
test("dates derive from last committed row or description changes, not build time", async () => {
  const root = await mkdtemp(join(tmpdir(), "ops-backlog-"));
  const git = (...args) =>
    execFileSync("git", args, {
      cwd: root,
      env: {
        ...process.env,
        GIT_AUTHOR_DATE: "2026-11-01T12:00:00Z",
        GIT_COMMITTER_DATE: "2026-11-01T12:00:00Z",
      },
      stdio: "pipe",
    });
  try {
    await mkdir(join(root, "docs"));
    git("init");
    await writeFile(join(root, "docs/project-backlog.md"), source);
    await writeFile(
      join(root, "docs/public-backlog-descriptions.json"),
      JSON.stringify(descriptions, null, 2),
    );
    git("add", "docs");
    git(
      "-c",
      "user.name=Test",
      "-c",
      "user.email=test@example.com",
      "-c",
      "commit.gpgsign=false",
      "commit",
      "-m",
      "Fixture",
    );
    assert.equal(gitUpdates(root).get("OPS-06"), "2026-11-01");
    await writeFile(
      join(root, "docs/project-backlog.md"),
      source.replace("Dashboard", "Uncommitted change"),
    );
    assert.equal(gitUpdates(root).get("OPS-06"), "2026-11-01");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
// Minimal DOM contract harness; actual generated markup is additionally tested with jsdom locally.
function element(dataset = {}) {
  return {
    dataset,
    value: "",
    hidden: false,
    open: false,
    children: [],
    listeners: {},
    attributes: {},
    textContent: "",
    className: "",
    append(child) {
      this.children.push(child);
    },
    setAttribute(key, value) {
      this.attributes[key] = value;
    },
    addEventListener(key, fn) {
      this.listeners[key] = fn;
    },
    querySelector() {
      return this.inner;
    },
    focus() {
      this.focused = true;
    },
    scrollIntoView() {
      this.scrolled = true;
    },
  };
}
test("dashboard filters combine, counters toggle, views preserve state and dependencies reveal hidden tickets", async () => {
  const tickets = [
    element({
      status: "Done",
      priority: "P3",
      stage: "0",
      search: "ops-01 foundation",
    }),
    element({
      status: "In Progress",
      priority: "P1",
      stage: "1",
      search: "ops-06 dashboard",
    }),
  ];
  tickets.forEach((t, i) => {
    t.id = ["OPS-01", "OPS-06"][i];
    t.inner = element();
  });
  const statuses = ["Backlog", "Next To Do", "In Progress", "Done"];
  const counters = statuses.map((status) => element({ counter: status }));
  const columns = statuses.map((status) => {
    const e = element({ column: status });
    e.inner = element();
    return e;
  });
  const ids = Object.fromEntries(
    [
      "search",
      "priority",
      "stage",
      "status",
      "board",
      "tickets",
      "kanban-view",
      "list-view",
      "results",
      "empty",
      "reset",
    ].map((id) => [id, element()]),
  );
  const document = {
    listeners: {},
    querySelectorAll(selector) {
      return selector === ".ticket"
        ? tickets
        : selector === "[data-column]"
          ? columns
          : counters;
    },
    getElementById(id) {
      return ids[id];
    },
    addEventListener(key, fn) {
      this.listeners[key] = fn;
    },
  };
  const window = element(),
    location = { hash: "" };
  runInNewContext(
    await readFile(
      new URL("./public-backlog-client.js", import.meta.url),
      "utf8",
    ),
    { document, window, location },
  );
  const fire = (id, event) => ids[id].listeners[event]();
  ids.search.value = "dashboard";
  fire("search", "input");
  assert.equal(tickets[0].hidden, true);
  assert.equal(tickets[1].hidden, false);
  ids.priority.value = "P3";
  fire("priority", "change");
  assert.ok(tickets.every((t) => t.hidden));
  assert.equal(ids.empty.hidden, false);
  fire("reset", "click");
  assert.ok(tickets.every((t) => !t.hidden));
  ids.stage.value = "1";
  fire("stage", "change");
  assert.equal(tickets[0].hidden, true);
  ids.status.value = "Done";
  fire("status", "change");
  assert.ok(tickets.every((t) => t.hidden));
  fire("reset", "click");
  counters[3].listeners.click();
  assert.equal(ids.status.value, "Done");
  counters[3].listeners.click();
  assert.equal(ids.status.value, "");
  tickets[1].open = true;
  fire("kanban-view", "click");
  assert.equal(ids.board.className, "kanban");
  assert.equal(tickets[1].open, true);
  fire("list-view", "click");
  assert.equal(ids.board.className, "list");
  ids.search.value = "nothing";
  fire("search", "input");
  location.hash = "#OPS-01";
  window.listeners.hashchange();
  assert.equal(tickets[0].hidden, false);
  assert.equal(tickets[0].open, true);
  assert.equal(tickets[0].inner.focused, true);
});
test("repository generator builds deterministically without copying private notes", async () => {
  const html = await build();
  assert.equal(html, await build());
  assert.equal((html.match(/class="ticket /g) || []).length, 30);
  assert.ok(!html.includes("Acceptance policy"));
  assert.ok(html.includes("Orange Pill Show"));
  assert.ok(html.includes('src="brand/orange-pill-show-transparent.png"'));
  assert.ok(html.includes("<footer><strong>THE SHOW MUST GO ON</strong>"));
  assert.ok(!/build first|broadcast later/i.test(html));
  assert.deepEqual(
    await readFile(
      "public-backlog-dist/brand/orange-pill-show-transparent.png",
    ),
    await readFile("public/brand/orange-pill-show-transparent.png"),
  );
});

test("four workflow columns, counters and filters use the requested names and order", () => {
  assert.deepEqual(statuses, ["Backlog", "Next To Do", "In Progress", "Done"]);
  const backlog = parseBacklog(source, descriptions);
  const html = renderDashboard(backlog, new Map(), "", "");
  for (const attr of ["data-column", "data-counter"]) {
    assert.deepEqual(
      [...html.matchAll(new RegExp(attr + '=\"([^\"]+)\"', "g"))].map(
        (match) => match[1],
      ),
      statuses,
    );
  }
  assert.equal(backlog.tickets[1].status, "In Progress");
  for (const [oldName, newName] of [
    ["Future", "Backlog"],
    ["Planned", "Next To Do"],
  ]) {
    assert.equal(
      parseBacklog(
        source.replace("🟠 In progress | P1", oldName + " | P1"),
        descriptions,
      ).tickets[1].status,
      newName,
    );
  }
});
