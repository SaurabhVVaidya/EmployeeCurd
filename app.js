const API = "api/employees.php";
let employees = [];
const $ = (id) => document.getElementById(id);
function message(text, type = "success") {
  const box = $("message");
  box.textContent = text;
  box.className = "message " + type;
  box.hidden = false;
}
function esc(v) {
  return String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[c],
  );
}
function initials(name) {
  return String(name || "?")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((x) => x[0])
    .join("")
    .toUpperCase();
}
function render(list) {
  $("resultCount").textContent = `${list.length} employee(s) shown`;
  if (!list.length) {
    $("employeeRows").innerHTML =
      '<tr><td colspan="6" class="empty">No employee records found.</td></tr>';
    return;
  }
  $("employeeRows").innerHTML = list
    .map(
      (e) => `<tr>
  <td><span class="person"><b class="personicon">${esc(initials(e.name))}</b><strong>${esc(e.name)}</strong></span></td>
  <td>${esc(e.email)}</td><td>${esc(e.phone || "—")}</td><td><span class="dept">${esc(e.department || "Unassigned")}</span></td>
  <td>${e.created_at ? esc(new Date(e.created_at.replace(" ", "T")).toLocaleDateString()) : "—"}</td>
  <td><a class="editlink" href="edit.html?id=${Number(e.id)}">Edit</a><button class="deletelink" data-id="${Number(e.id)}">Delete</button></td></tr>`,
    )
    .join("");
  document
    .querySelectorAll(".deletelink")
    .forEach((b) =>
      b.addEventListener("click", () => removeEmployee(Number(b.dataset.id))),
    );
}
async function load() {
  try {
    const r = await fetch(API);
    const j = await r.json();
    if (!r.ok || !j.success) throw Error(j.message);
    employees = j.data || [];
    $("totalCount").textContent = employees.length;
    $("departmentCount").textContent = new Set(
      employees.map((e) => e.department).filter(Boolean),
    ).size;
    render(employees);
    const params = new URLSearchParams(location.search);
    if (params.has("message")) message(params.get("message"));
  } catch (e) {
    $("employeeRows").innerHTML =
      `<tr><td colspan="6" class="empty">${esc(e.message)} Start Apache/MySQL and check config/db.php.</td></tr>`;
    $("resultCount").textContent = "Unable to load records";
  }
}
async function removeEmployee(id) {
  if (!confirm("Delete this employee?")) return;
  try {
    const r = await fetch(API, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const j = await r.json();
    if (!r.ok || !j.success) throw Error(j.message);
    message(j.message);
    await load();
  } catch (e) {
    message(e.message, "error");
  }
}
$("searchInput").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  render(
    employees.filter((x) =>
      [x.name, x.email, x.phone, x.department].some((v) =>
        String(v || "")
          .toLowerCase()
          .includes(q),
      ),
    ),
  );
});
load();
