const sampleReports = [
  { id: "s1", kind: "lost", title: "Mochi â€” grey-and-white cat", description: "Small cat with a blue collar. Very shy, responds to Mochi.", category: "pets", area: "Camden", when: "Yesterday", name: "Amina", sample: true, icon: "ðŸˆ" },
  { id: "s2", kind: "found", title: "Grey-and-white cat near the canal", description: "Friendly cat with a blue collar, seen close to the canal path.", category: "pets", area: "Camden", when: "Today", name: "Sam", sample: true, icon: "ðŸˆ" },
  { id: "s3", kind: "lost", title: "Navy backpack", description: "Navy backpack with a small planet patch on the front pocket.", category: "bags", area: "Islington", when: "Today", name: "Leo", sample: true, icon: "ðŸŽ’" },
  { id: "s4", kind: "found", title: "Blue water bottle", description: "Reusable bottle left beside the basketball court after school.", category: "other", area: "Islington", when: "Yesterday", name: "Maya", sample: true, icon: "ðŸ§´" },
  { id: "s5", kind: "found", title: "Set of three keys", description: "Three keys on a green fabric keyring. Found by the station entrance.", category: "keys", area: "Camden", when: "This week", name: "Noah", sample: true, icon: "ðŸ”‘" },
  { id: "s6", kind: "lost", title: "Black wireless earbuds", description: "Small black charging case, possibly left on the number 24 bus.", category: "electronics", area: "Kentish Town", when: "Yesterday", name: "Zara", sample: true, icon: "ðŸŽ§" },
  { id: "s7", kind: "found", title: "Striped scarf", description: "Green and cream scarf found on a bench in the park.", category: "bags", area: "Kentish Town", when: "Earlier", name: "Eli", sample: true, icon: "ðŸ§£" },
  { id: "s8", kind: "lost", title: "Silver water bottle", description: "Tall metal bottle with a small star sticker near the lid.", category: "other", area: "Highbury", when: "This week", name: "Ivy", sample: true, icon: "ðŸ§´" },
  { id: "s9", kind: "found", title: "Black earbud case", description: "Black charging case found on a bus seat heading toward Camden.", category: "electronics", area: "Camden", when: "Today", name: "Rafi", sample: true, icon: "ðŸŽ§" }
];
const categoryInfo = { pets: ["ðŸ¾", "Pets"], electronics: ["ðŸŽ§", "Electronics"], bags: ["ðŸŽ’", "Bags & clothing"], keys: ["ðŸ”‘", "Keys & cards"], other: ["âœ³", "Other"] };
const $ = (selector) => document.querySelector(selector);
const grid = $("#listing-grid");
let userReports = readReports();
let savedIds = new Set(JSON.parse(localStorage.getItem("reunite-saved") || "[]"));
let activeKind = "all";
let toastTimer;

function readReports() {
  try { const stored = JSON.parse(localStorage.getItem("reunite-reports") || "[]"); return Array.isArray(stored) ? stored : []; }
  catch { return []; }
}
function allReports() { return [...userReports, ...sampleReports]; }
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]); }
function normal(value) { return String(value || "").trim().toLocaleLowerCase(); }
function hasPossibleMatch(report) {
  return allReports().some((other) => {
    if (other.id === report.id || other.kind === report.kind || other.category !== report.category || normal(other.area) !== normal(report.area)) return false;
    const words = `${report.title} ${report.description}`.toLocaleLowerCase().match(/[a-z0-9]{4,}/g) || [];
    const otherText = `${other.title} ${other.description}`.toLocaleLowerCase();
    return words.some((word) => otherText.includes(word));
  });
}
function updateAreas() {
  const select = $("#area");
  const selected = select.value || "all";
  const areas = [...new Set(allReports().map((item) => item.area).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  select.innerHTML = '<option value="all">Everywhere</option>' + areas.map((area) => `<option value="${escapeHtml(area)}">${escapeHtml(area)}</option>`).join("");
  select.value = areas.includes(selected) ? selected : "all";
}
function render() {
  updateAreas();
  const query = normal($("#search").value);
  const category = $("#category").value;
  const area = $("#area").value;
  const filtered = allReports().filter((item) => {
    const text = `${item.title} ${item.description} ${item.area} ${item.name}`.toLocaleLowerCase();
    return (activeKind === "all" || item.kind === activeKind) && (category === "all" || item.category === category) && (area === "all" || item.area === area) && (!query || text.includes(query));
  });
  $("#report-count").textContent = filtered.length;
  grid.innerHTML = filtered.map((item) => {
    const [icon, categoryName] = categoryInfo[item.category] || categoryInfo.other;
    const possible = hasPossibleMatch(item);
    const saved = savedIds.has(item.id);
    return `<article class="listing-card"><div class="card-top"><span class="category-icon" aria-label="${escapeHtml(categoryName)}">${item.icon || icon}</span><span class="status-pill status-${item.kind}">${item.kind === "lost" ? "LOST" : "FOUND"}${item.sample ? '<span class="sample-label">EXAMPLE</span>' : ""}</span></div><h3>${escapeHtml(item.title)}</h3><p class="description">${escapeHtml(item.description)}</p><div class="card-meta"><span>â—· &nbsp;${escapeHtml(item.when)}</span><span class="area-name">âŒ– &nbsp;${escapeHtml(item.area)}</span></div><div class="card-footer"><span class="posted-by">Posted by ${escapeHtml(item.name)}</span><button class="match-btn" data-save="${escapeHtml(item.id)}" aria-pressed="${saved}">${saved ? "âœ“ Saved" : possible ? "âœ³ Possible match" : "â™¡ Save report"}</button></div></article>`;
  }).join("");
  $("#empty-state").hidden = filtered.length > 0;
  grid.hidden = filtered.length === 0;
}
function showToast(message) {
  const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
function openDialog() { $("#form-error").textContent = ""; $("#report-dialog").showModal(); }
document.querySelectorAll("[data-open-report]").forEach((button) => button.addEventListener("click", openDialog));
document.querySelectorAll("[data-close-dialog]").forEach((button) => button.addEventListener("click", () => $("#report-dialog").close()));
$("#report-dialog").addEventListener("click", (event) => { if (event.target === $("#report-dialog")) $("#report-dialog").close(); });
$("#search").addEventListener("input", render);
$("#category").addEventListener("change", render);
$("#area").addEventListener("change", render);
document.querySelectorAll("[data-kind]").forEach((button) => button.addEventListener("click", () => {
  activeKind = button.dataset.kind;
  document.querySelectorAll("[data-kind]").forEach((toggle) => toggle.classList.toggle("active", toggle === button));
  render();
}));
$("#dismiss-demo").addEventListener("click", () => $(".demo-banner").remove());
grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-save]");
  if (!button) return;
  const id = button.dataset.save;
  if (savedIds.has(id)) { savedIds.delete(id); showToast("Removed from your saved reports."); }
  else { savedIds.add(id); showToast("Saved on this device. Check back for updates."); }
  localStorage.setItem("reunite-saved", JSON.stringify([...savedIds])); render();
});
$("#report-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const title = String(form.get("title") || "").trim();
  const description = String(form.get("description") || "").trim();
  const area = String(form.get("area") || "").trim();
  const name = String(form.get("name") || "").trim();
  if (!title || !description || !area || !name) { $("#form-error").textContent = "Please fill in each field before posting."; return; }
  const category = String(form.get("category"));
  const report = { id: `local-${Date.now()}`, kind: String(form.get("kind")), title, description, category, area, when: String(form.get("when")), name, sample: false, icon: categoryInfo[category]?.[0] || "âœ³" };
  userReports.unshift(report);
  localStorage.setItem("reunite-reports", JSON.stringify(userReports));
  event.currentTarget.reset(); $("#report-dialog").close();
  $("#search").value = ""; $("#category").value = "all"; $("#area").value = "all"; activeKind = "all";
  document.querySelectorAll("[data-kind]").forEach((toggle) => toggle.classList.toggle("active", toggle.dataset.kind === "all"));
  render(); showToast(hasPossibleMatch(report) ? "Report added â€” there may be a match in the same area." : "Report added to this deviceâ€™s board.");
});
render();

