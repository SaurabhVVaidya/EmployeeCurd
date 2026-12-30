const API = "api/employees.php",
  form = document.getElementById("employeeForm");
const edit = location.pathname.endsWith("edit.html"),
  box = document.getElementById("formMessage");
function show(text) {
  box.textContent = text;
  box.className = "message error";
  box.hidden = false;
}
async function request(options = {}) {
  const r = await fetch(API, options),
    j = await r.json();
  if (!r.ok || !j.success) throw Error(j.message || "Request failed");
  return j;
}
if (edit) {
  const id = new URLSearchParams(location.search).get("id");
  if (!id || !/^\d+$/.test(id)) {
    show("A valid employee ID is required.");
    form.querySelector("button").disabled = true;
  } else
    request()
      .then((j) => {
        const e = j.data.find((x) => String(x.id) === id);
        if (!e) throw Error("Employee not found.");
        document.getElementById("employeeId").value = e.id;
        ["name", "email", "phone", "department"].forEach(
          (k) => (document.getElementById(k).value = e[k] || ""),
        );
      })
      .catch((e) => {
        show(e.message);
        form.querySelector("button").disabled = true;
      });
}
form.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  box.hidden = true;
  const btn = form.querySelector("button");
  btn.disabled = true;
  btn.textContent = "Saving...";
  const data = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    department: document.getElementById("department").value,
  };
  if (edit) data.id = Number(document.getElementById("employeeId").value);
  try {
    const j = await request({
      method: edit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    location.href = "index.html?message=" + encodeURIComponent(j.message);
  } catch (e) {
    show(e.message);
    btn.disabled = false;
    btn.textContent = edit ? "Save changes" : "Save employee";
  }
});
