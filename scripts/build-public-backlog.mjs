/* global process, console */
// Original OPS implementation. No BitcoinWalk source or assets are included.
import { readFile, mkdir, writeFile, rm, copyFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const statuses = ["Backlog", "Next To Do", "In Progress", "Done"];
export const statusKey = (status) => status.toLowerCase().replaceAll(" ", "-");
export const escapeHtml = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const cleanStatus = (text) => {
  const status = text.replace(/^[^A-Za-z]+/, "");
  return (
    { Future: "Backlog", Planned: "Next To Do", "In progress": "In Progress" }[
      status
    ] ?? status
  );
};
const cells = (line) =>
  line
    .slice(1, -1)
    .split("|")
    .map((cell) => cell.trim());

export function validatePublicText(value) {
  // Public-source allowlisting is the primary boundary; these detect common mistakes.
  if (
    /nsec1[0-9a-z]+|-----BEGIN [\w ]*PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]+|github_pat_[A-Za-z0-9_]+|(?:\/home\/|\/var\/backups\/)|\b(?:\d{1,3}\.){3}\d{1,3}\b|\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(
      value,
    )
  )
    throw new Error(
      "Public input contains a potential secret or private operational detail",
    );
}

export function parseBacklog(markdown, descriptions) {
  validatePublicText(markdown);
  validatePublicText(JSON.stringify(descriptions));
  const reviewed = markdown.match(/^Last reviewed: (.+)$/m)?.[1];
  if (!reviewed || !Number.isFinite(Date.parse(reviewed)))
    throw new Error("Missing or invalid Last reviewed date");
  if (
    !descriptions ||
    Array.isArray(descriptions) ||
    typeof descriptions !== "object"
  )
    throw new Error("Invalid descriptions object");
  const stages = [],
    tickets = [];
  let headers;
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\|\s*ID\s*\|/.test(line)) {
      headers = cells(line);
      continue;
    }
    if (/^\|\s*\d+\./.test(line)) {
      const [name, rawStatus] = cells(line);
      const [, number, title] = name.match(/^(\d+)\. (.+)$/) ?? [];
      if (!title || !statuses.includes(cleanStatus(rawStatus ?? "")))
        throw new Error("Invalid stage");
      stages.push({ number: Number(number), title });
    }
    if (!/^\|\s*OPS-/.test(line)) continue;
    const row = cells(line);
    if (!headers || row.length !== headers.length)
      throw new Error("Malformed ticket row");
    const get = (name) => row[headers.indexOf(name)];
    const id = get("ID"),
      stage = get("Stage"),
      title = get("Title");
    const status = cleanStatus(get("Status") ?? "");
    const priority = get("Priority");
    const dependencyText = get("Depends on") ?? "";
    if (
      !/^OPS-\d{2,}$/.test(id ?? "") ||
      !title ||
      !/^\d+$/.test(stage ?? "") ||
      !statuses.includes(status) ||
      !["P1", "P2", "P3"].includes(priority)
    )
      throw new Error(`Invalid ticket: ${id}`);
    const dependencies = dependencyText
      ? dependencyText.split(",").map((id) => id.trim())
      : [];
    if (
      new Set(dependencies).size !== dependencies.length ||
      dependencies.some((id) => !/^OPS-\d{2,}$/.test(id))
    )
      throw new Error(`Invalid dependencies: ${id}`);
    const description = descriptions[id];
    if (
      typeof description !== "string" ||
      description.length < 30 ||
      description.length > 1000
    )
      throw new Error(`Invalid description: ${id}`);
    tickets.push({
      id,
      stage,
      title,
      status,
      priority,
      dependencies,
      description,
    });
  }
  if (!stages.length || stages.some((stage, i) => stage.number !== i))
    throw new Error("Stages must be unique and contiguous from zero");
  const byId = new Map(tickets.map((ticket) => [ticket.id, ticket]));
  if (!tickets.length || byId.size !== tickets.length)
    throw new Error("Missing tickets or duplicate IDs");
  for (const ticket of tickets) {
    if (!stages.some((stage) => String(stage.number) === ticket.stage))
      throw new Error(`Unknown stage: ${ticket.id}`);
    if (ticket.dependencies.some((id) => !byId.has(id)))
      throw new Error(`Unknown dependency: ${ticket.id}`);
  }
  if (Object.keys(descriptions).some((id) => !byId.has(id)))
    throw new Error("Orphan description");
  const visiting = new Set(),
    visited = new Set();
  function visit(id) {
    if (visiting.has(id)) throw new Error(`Dependency cycle: ${id}`);
    if (visited.has(id)) return;
    visiting.add(id);
    for (const dependency of byId.get(id).dependencies) visit(dependency);
    visiting.delete(id);
    visited.add(id);
  }
  for (const ticket of tickets) visit(ticket.id);
  return { reviewed, stages, tickets };
}

export function gitUpdates(root) {
  const history = execFileSync(
    "git",
    [
      "log",
      "--format=OPS_DATE:%cs",
      "--no-ext-diff",
      "--unified=0",
      "-p",
      "--",
      "docs/project-backlog.md",
      "docs/public-backlog-descriptions.json",
    ],
    { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  const dates = new Map();
  let date;
  for (const line of history.split(/\r?\n/)) {
    if (line.startsWith("OPS_DATE:")) date = line.slice(9);
    const id = line.match(/^\+(?:\|\s*|\s*")(OPS-\d+)\b/)?.[1];
    if (date && id && !dates.has(id)) dates.set(id, date);
  }
  return dates;
}

export function renderDashboard(backlog, dates, css, client) {
  const e = escapeHtml;
  const cards = backlog.tickets
    .map(
      (ticket) =>
        `<details id="${ticket.id}" class="ticket ${statusKey(ticket.status)}" data-status="${e(ticket.status)}" data-priority="${ticket.priority}" data-stage="${ticket.stage}" data-search="${e([ticket.id, ticket.title, ticket.description, ...ticket.dependencies].join(" ").toLowerCase())}"><summary><span class="ticket-meta"><strong>${ticket.id}</strong><span>${ticket.priority} · Stage ${ticket.stage}</span></span><span class="ticket-title">${e(ticket.title)}</span><span class="badge">${ticket.status}</span></summary><div class="description"><p>${e(ticket.description)}</p><p class="date">Last committed update: ${dates.has(ticket.id) ? `<time datetime="${e(dates.get(ticket.id))}">${e(dates.get(ticket.id))}</time>` : "Not yet recorded"}</p><div class="dependencies">Dependencies: ${ticket.dependencies.length ? ticket.dependencies.map((id) => `<a href="#${id}">${id}</a>`).join(" ") : "None"}</div><a class="permalink" href="#${ticket.id}">Link to ${ticket.id}</a></div></details>`,
    )
    .join("\n");
  const options = (values) =>
    values
      .map(
        ([value, label]) => `<option value="${e(value)}">${e(label)}</option>`,
      )
      .join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#ff701f"><meta name="description" content="Orange Pill Show public delivery backlog and Kanban dashboard"><title>OPS — Public backlog</title><style>${css}</style></head><body>
<a class="skip" href="#backlog">Skip to backlog</a><header><a class="brand" href="#backlog" aria-label="Orange Pill Show backlog"><img width="1774" height="887" class="brand-logo" src="brand/orange-pill-show-transparent.png" alt="Orange Pill Show"></a><a href="https://github.com/0xRivers/orange-pill-show">GitHub mirror ↗</a></header>
<main><div class="eyebrow">THE SHOW MUST GO ON</div><h1>Open work.<br><span>Visible progress.</span></h1><p class="lede">The public delivery backlog for Orange Pill Show.<br>Culture, creativity and human flourishing. Built in the open.</p><p class="reviewed">Last reviewed: ${e(backlog.reviewed)} · ${backlog.tickets.length} tickets</p>
<div class="counters" aria-label="Status totals">${statuses.map((status) => `<button type="button" class="counter ${statusKey(status)}" data-counter="${status}" aria-pressed="false"><span>${status}</span><strong>${backlog.tickets.filter((t) => t.status === status).length}</strong></button>`).join("")}</div>
<section id="backlog" aria-labelledby="backlog-heading"><div class="section-top"><h2 id="backlog-heading">Delivery board</h2><div class="views" role="group" aria-label="Dashboard view"><button type="button" id="kanban-view" aria-pressed="false">Kanban</button><button type="button" id="list-view" aria-pressed="true">List</button></div></div>
<div class="filters"><label>Search<input id="search" type="search" placeholder="OPS-06, creator, artwork…"></label><label>Priority<select id="priority"><option value="">All priorities</option>${options(["P1", "P2", "P3"].map((p) => [p, p]))}</select></label><label>Stage<select id="stage"><option value="">All stages</option>${options(backlog.stages.map((s) => [s.number, `${s.number}. ${s.title}`]))}</select></label><label>Status<select id="status"><option value="">All statuses</option>${options(statuses.map((s) => [s, s]))}</select></label><button id="reset" type="button">Reset</button></div>
<p id="results" role="status" aria-live="polite">${backlog.tickets.length} of ${backlog.tickets.length} tickets</p><p id="empty" hidden>No tickets match. Try another filter or reset.</p><div id="board" class="list"><div id="tickets">${cards}</div>${statuses.map((s) => `<section class="column ${statusKey(s)}" data-column="${s}" aria-label="${s}"><h3>${s} <span class="column-count"></span></h3><div class="column-items"></div></section>`).join("")}</div></section>
<p class="note">P1: immediate work · P2: queued work · P3: later work or completed history.<br>Dates record committed tracker and description changes, not time spent coding. This board is read-only.</p></main>
<footer><strong>THE SHOW MUST GO ON</strong><a href="https://github.com/0xRivers/orange-pill-show/blob/main/docs/project-backlog.md">Maintained source ↗</a><span>GitHub is a secondary mirror. GRASP is the canonical forge.</span></footer><noscript><p>JavaScript is off. All tickets and descriptions remain available in list view.</p></noscript><script>${client}</script></body></html>`;
}

export async function build(root = process.cwd()) {
  const [markdown, descriptions, css, client] = await Promise.all([
    readFile(resolve(root, "docs/project-backlog.md"), "utf8"),
    readFile(resolve(root, "docs/public-backlog-descriptions.json"), "utf8"),
    readFile(resolve(root, "scripts/public-backlog.css"), "utf8"),
    readFile(resolve(root, "scripts/public-backlog-client.js"), "utf8"),
  ]);
  const logo = resolve(root, "public/brand/orange-pill-show-transparent.png");
  await readFile(logo); // Fail before replacing output if the official asset is missing.
  const backlog = parseBacklog(markdown, JSON.parse(descriptions));
  const html = renderDashboard(backlog, gitUpdates(root), css, client);
  validatePublicText(markdown + descriptions);
  const output = resolve(root, "public-backlog-dist");
  await rm(output, { recursive: true, force: true });
  await mkdir(resolve(output, "brand"), { recursive: true });
  await copyFile(
    logo,
    resolve(output, "brand/orange-pill-show-transparent.png"),
  );
  await writeFile(resolve(output, "index.html"), html);
  await writeFile(resolve(output, ".nojekyll"), "");
  console.log(
    `Built ${backlog.tickets.length} OPS tickets across ${backlog.stages.length} stages.`,
  );
  return html;
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  await build();
