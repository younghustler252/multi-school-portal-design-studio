const branches = [
  { id: "ikeja", name: "Ikeja · Main campus", address: "Allen Avenue, Ikeja, Lagos", staff: 42, students: 680, opened: "September 2018", status: "Active" },
  { id: "lekki", name: "Lekki · East campus", address: "Admiralty Way, Lekki, Lagos", staff: 28, students: 415, opened: "September 2022", status: "Active" }
];

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

export function renderBranchManagement(root, renderIcons) {
  const activeCount = branches.filter((branch) => branch.status === "Active").length;
  root.innerHTML = `
    <section class="branch-management" aria-labelledby="branch-list-title">
      <div class="branch-summary-grid">
        <article class="branch-summary-card"><span>Total branches</span><strong>${branches.length}</strong><small>Registered school locations</small></article>
        <article class="branch-summary-card"><span>Active branches</span><strong>${activeCount}</strong><small>Currently available locations</small></article>
        <article class="branch-summary-card"><span>School-wide records</span><strong>Shared</strong><small>Access depends on user permissions</small></article>
      </div>
      <section class="branch-list-panel">
        <div class="branch-list-heading">
          <div><h2 id="branch-list-title">School branches</h2><p>Each branch can have its own staff, students and operational records.</p></div>
          <div class="branch-list-actions"><span class="branch-count-pill">${branches.length} locations</span><button class="button primary" type="button" data-branch-action="add"><i data-lucide="plus"></i> Add branch</button></div>
        </div>
        <div class="branch-list" aria-live="polite">
          ${branches.map((branch) => `
            <article class="branch-management-card" data-branch-card="${escapeHtml(branch.id)}">
              <div class="branch-management-icon"><i data-lucide="building-2"></i></div>
              <div class="branch-management-main">
                <div class="branch-name-row"><h3>${escapeHtml(branch.name)}</h3><span class="status-pill active">${escapeHtml(branch.status)}</span></div>
                <p>${escapeHtml(branch.address)}</p>
                <div class="branch-meta"><span>${branch.staff} staff</span><span>${branch.students} students</span><span>Opened ${escapeHtml(branch.opened)}</span></div>
              </div>
              <button type="button" class="branch-edit-button" data-branch-action="edit" data-branch-id="${escapeHtml(branch.id)}">Edit details</button>
            </article>`).join("")}
        </div>
      </section>
      <div class="branch-management-bottom">
        <article class="branch-info-panel"><i data-lucide="shield-check"></i><div><h3>Branch access and data</h3><p>Branch visibility should follow each user's assigned branch access and permissions. Changing campus context here is a UI preview only.</p></div></article>
        <article class="branch-info-panel"><i data-lucide="info"></i><div><h3>Illustrative information</h3><p>Addresses, opening dates and staff/student counts are sample data, not live SchoolOS records.</p></div></article>
      </div>
      <section class="branch-editor" id="branch-editor" hidden aria-labelledby="branch-editor-title">
        <div class="branch-editor-head"><div><h2 id="branch-editor-title">Add a branch</h2><p>Enter the branch details for this school.</p></div><button type="button" class="branch-editor-close" data-branch-action="close" aria-label="Close editor"><i data-lucide="x"></i></button></div>
        <form id="branch-editor-form">
          <input type="hidden" name="id">
          <label>Branch name<input name="name" required maxlength="80" placeholder="e.g. Yaba · North campus"></label>
          <label>Address<input name="address" required maxlength="160" placeholder="Street, area, city"></label>
          <div class="branch-editor-actions"><button type="button" class="button branch-button-secondary" data-branch-action="close">Cancel</button><button type="submit" class="button primary branch-button-primary">Save branch preview</button></div>
        </form>
        <small>Prototype only: changes are held in this browser session and are not saved to SchoolOS.</small>
      </section>
      <p class="branch-feedback" id="branch-feedback" role="status" aria-live="polite"></p>
    </section>`;
  renderIcons();
}

export function initBranchManagement(root, renderIcons) {
  if (root.dataset.branchEventsBound === "true") return;
  root.dataset.branchEventsBound = "true";

  root.addEventListener("click", (event) => {
    const button = event.target.closest("[data-branch-action]");
    if (!button) return;
    const action = button.dataset.branchAction;
    const editor = root.querySelector("#branch-editor");
    const form = root.querySelector("#branch-editor-form");
    if (action === "add" || action === "edit") {
      form.reset();
      form.elements.id.value = "";
      if (action === "edit") {
        const branch = branches.find((item) => item.id === button.dataset.branchId);
        if (!branch) return;
        form.elements.id.value = branch.id;
        form.elements.name.value = branch.name;
        form.elements.address.value = branch.address;
      }
      root.querySelector("#branch-editor-title").textContent =
        action === "add" ? "Add a branch" : "Edit branch details";
      editor.hidden = false;
      form.elements.name.focus();
      return;
    }
    if (action === "close") editor.hidden = true;
  });

  root.addEventListener("submit", (event) => {
    if (event.target.id !== "branch-editor-form") return;
    event.preventDefault();
    const form = event.target;
    const id = form.elements.id.value;
    const name = form.elements.name.value.trim();
    const address = form.elements.address.value.trim();
    if (!name || !address) return;

    if (id) {
      const branch = branches.find((item) => item.id === id);
      if (branch) Object.assign(branch, { name, address });
    } else {
      branches.push({
        id: `branch-${Date.now()}`, name, address,
        staff: 0, students: 0, opened: "Not set", status: "Active"
      });
    }
    renderBranchManagement(root, renderIcons);
    const feedback = root.querySelector("#branch-feedback");
    feedback.textContent = id
      ? "Branch details updated in this local preview. No SchoolOS records were changed."
      : "Branch added to this local preview. No SchoolOS records were changed.";
  });
}
