/* global document, window, location */
// Keep the same ticket elements across views so open state and links survive.
const tickets = [...document.querySelectorAll(".ticket")];
const columns = [...document.querySelectorAll("[data-column]")];
const counters = [...document.querySelectorAll("[data-counter]")];
const controls = Object.fromEntries(
  ["search", "priority", "stage", "status"].map((id) => [
    id,
    document.getElementById(id),
  ]),
);
const board = document.getElementById("board");
const list = document.getElementById("tickets");
const kanbanButton = document.getElementById("kanban-view");
const listButton = document.getElementById("list-view");
let view = "list";
function filterTickets() {
  let count = 0;
  for (const ticket of tickets) {
    const visible =
      ticket.dataset.search.includes(
        controls.search.value.trim().toLowerCase(),
      ) &&
      ["priority", "stage", "status"].every(
        (key) =>
          !controls[key].value || controls[key].value === ticket.dataset[key],
      );
    ticket.hidden = !visible;
    if (visible) count++;
  }
  document.getElementById("results").textContent =
    `${count} of ${tickets.length} tickets`;
  document.getElementById("empty").hidden = count !== 0;
  for (const column of columns)
    column.querySelector(".column-count").textContent = tickets.filter(
      (t) => !t.hidden && t.dataset.status === column.dataset.column,
    ).length;
  for (const counter of counters)
    counter.setAttribute(
      "aria-pressed",
      String(counter.dataset.counter === controls.status.value),
    );
}
function setView(next) {
  view = next;
  board.className = view;
  for (const ticket of tickets) {
    const target =
      view === "list"
        ? list
        : columns
            .find((column) => column.dataset.column === ticket.dataset.status)
            .querySelector(".column-items");
    target.append(ticket);
  }
  kanbanButton.setAttribute("aria-pressed", String(view === "kanban"));
  listButton.setAttribute("aria-pressed", String(view === "list"));
  filterTickets();
}
function reset() {
  for (const control of Object.values(controls)) control.value = "";
  filterTickets();
}
function openHash() {
  const ticket = tickets.find(
    (t) => "#" + t.id === location.hash.toUpperCase(),
  );
  if (!ticket) return;
  reset();
  ticket.open = true;
  ticket.querySelector("summary").focus();
  ticket.scrollIntoView({ block: "center", inline: "nearest" });
}
for (const [id, control] of Object.entries(controls))
  control.addEventListener(id === "search" ? "input" : "change", filterTickets);
for (const counter of counters)
  counter.addEventListener("click", () => {
    controls.status.value =
      controls.status.value === counter.dataset.counter
        ? ""
        : counter.dataset.counter;
    filterTickets();
  });
kanbanButton.addEventListener("click", () => setView("kanban"));
listButton.addEventListener("click", () => setView("list"));
document.getElementById("reset").addEventListener("click", reset);
// Re-clicking the current dependency must also reopen it after filters change.
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#OPS-"]');
  if (link && link.hash.toUpperCase() === location.hash.toUpperCase())
    openHash();
});
window.addEventListener("hashchange", openHash);
filterTickets();
openHash();
