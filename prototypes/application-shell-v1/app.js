const workspaces = {
  overview: { label: "School overview", icon: "layout-dashboard", eyebrow: "ADMINISTRATION", title: "School overview", subtitle: "A clear picture of what is happening across your school today.", groups: [
    ["MAIN", [["layout-dashboard", "Dashboard"], ["calendar-days", "School calendar"]]],
    ["PEOPLE & ADMISSIONS", [["users-round", "Students"], ["graduation-cap", "Teachers"], ["user-round-check", "Admissions"]]],
    ["ACADEMICS", [["book-open", "Classes & subjects"], ["clipboard-check", "Attendance"], ["file-check", "Examinations"], ["file-chart-column", "Report cards"]]],
    ["MANAGEMENT", [["wallet", "Finance management"], ["chart-no-axes-combined", "Analytics"], ["settings", "School settings"]]]
  ]},
  finance: { label: "Finance management", icon: "wallet", eyebrow: "SCHOOL MANAGEMENT / FINANCE", title: "Finance management", subtitle: "Manage fees, invoices, payments and school expenditure.", groups: [
    ["FINANCE OVERVIEW", [["wallet", "Finance dashboard"], ["receipt-text", "Fee structures"]]],
    ["BILLING & COLLECTIONS", [["file-text", "Invoices"], ["receipt", "Receipts"], ["hand-coins", "Fee collection"], ["credit-card", "Payment records"], ["arrow-left-right", "Reconciliation"]]],
    ["ACCOUNTS", [["receipt-cent", "Expenses"], ["list-tree", "Expense categories"], ["book-text", "Ledger"], ["chart-no-axes-combined", "Financial reports"]]],
    ["FINANCE SETTINGS", [["settings", "Payment settings"]]]
  ]},
  academics: { label: "Academic management", icon: "graduation-cap", eyebrow: "SCHOOL MANAGEMENT / ACADEMICS", title: "Academic management", subtitle: "Manage classes, curriculum, examinations and report cards.", groups: [
    ["ACADEMIC SETUP", [["school", "Classes & sections"], ["book-open", "Subjects"], ["calendar-days", "Timetable"]]],
    ["TEACHING & LEARNING", [["clipboard-list", "Lesson plans"], ["book-marked", "Assignments"], ["clipboard-check", "Attendance"]]],
    ["ASSESSMENT", [["file-pen-line", "Examinations"], ["file-chart-column", "Report cards"], ["chart-no-axes-combined", "Academic analytics"]]]
  ]},
  people: { label: "People & HR", icon: "users-round", eyebrow: "SCHOOL MANAGEMENT / PEOPLE", title: "People & admissions", subtitle: "Manage students, families, teachers and school staff.", groups: [
    ["STUDENT MANAGEMENT", [["users-round", "Student directory"], ["user-round-plus", "Admissions"], ["folder-user", "Student records"]]],
    ["SCHOOL TEAM", [["graduation-cap", "Teachers"], ["users", "Staff directory"], ["calendar-check", "Leave & attendance"]]],
    ["ACCESS", [["shield-check", "Roles & permissions"]]]
  ]},
  operations: { label: "School operations", icon: "calendar-check", eyebrow: "SCHOOL MANAGEMENT / OPERATIONS", title: "School operations", subtitle: "Coordinate the day-to-day running of your school.", groups: [
    ["DAILY OPERATIONS", [["calendar-days", "School calendar"], ["clipboard-check", "Attendance"], ["megaphone", "Announcements"]]],
    ["ADMINISTRATION", [["file-text", "Documents"], ["messages-square", "Communication"], ["settings", "School settings"]]]
  ]},
  analytics: { label: "Reports & analytics", icon: "chart-no-axes-combined", eyebrow: "SCHOOL MANAGEMENT / INSIGHTS", title: "Reports & analytics", subtitle: "Understand school performance through trusted operational reports.", groups: [
    ["REPORTING", [["chart-no-axes-combined", "Overview"], ["users-round", "Enrolment reports"], ["wallet", "Financial reports"], ["clipboard-check", "Attendance reports"], ["graduation-cap", "Academic reports"]]]
  ]}
};

const elements = Object.fromEntries(["sidebar","side-nav","overlay","workspace-toggle","workspace-menu","workspace-options","workspace-label","eyebrow","page-title","page-subtitle","overview-view","finance-view","workspace-placeholder","placeholder-title","placeholder-copy","mobile-menu"].map((id) => [id, document.getElementById(id)]));
let currentWorkspace = "overview";
let activeNavigationItem = "Dashboard";

function renderIcons() { if (window.lucide) window.lucide.createIcons(); }
function closeWorkspaceMenu() { elements["workspace-menu"].classList.remove("open"); elements["workspace-toggle"].setAttribute("aria-expanded", "false"); }
function closeMobileNavigation() { elements.sidebar.classList.remove("open"); elements.overlay.classList.remove("show"); elements["mobile-menu"].setAttribute("aria-expanded", "false"); }

function setActiveNavigation(label) {
  activeNavigationItem = label;
  elements["side-nav"].querySelectorAll(".nav-item").forEach((item) => {
    const active = item.dataset.navigation === label;
    item.classList.toggle("active", active);
    if (active) item.setAttribute("aria-current", "page"); else item.removeAttribute("aria-current");
  });
}

function renderNavigation() {
  const workspace = workspaces[currentWorkspace];
  elements["side-nav"].innerHTML = workspace.groups.map(([heading, items]) => {
    const links = items.map(([icon, label]) => {
      const active = label === activeNavigationItem;
      const count = label === "Admissions" && currentWorkspace === "overview" ? '<span class="count">12</span>' : "";
      return '<button class="nav-item' + (active ? " active" : "") + '" type="button" data-navigation="' + label + '"' + (active ? ' aria-current="page"' : "") + '><i data-lucide="' + icon + '" aria-hidden="true"></i><span>' + label + '</span>' + count + '</button>';
    }).join("");
    return '<section class="group"><div class="group-label">' + heading + '</div>' + links + '</section>';
  }).join("");
  elements["side-nav"].querySelectorAll(".nav-item").forEach((item) => item.addEventListener("click", () => { setActiveNavigation(item.dataset.navigation); closeMobileNavigation(); }));
  renderIcons();
}

function renderWorkspaceOptions() {
  elements["workspace-options"].innerHTML = Object.entries(workspaces).map(([key, workspace]) => {
    const selected = key === currentWorkspace;
    return '<button class="workspace-option' + (selected ? " selected" : "") + '" data-workspace="' + key + '" type="button"' + (selected ? ' aria-current="true"' : "") + '><i data-lucide="' + workspace.icon + '" aria-hidden="true"></i><span><b>' + workspace.label + '</b><small>' + workspace.subtitle.split(".")[0] + '</small></span></button>';
  }).join("");
  elements["workspace-options"].querySelectorAll("[data-workspace]").forEach((button) => button.addEventListener("click", () => switchWorkspace(button.dataset.workspace)));
}

function switchWorkspace(key) {
  if (!Object.prototype.hasOwnProperty.call(workspaces, key)) return;
  currentWorkspace = key;
  const workspace = workspaces[key];
  activeNavigationItem = workspace.groups[0][1][0][1];
  elements["workspace-label"].textContent = workspace.label;
  elements.eyebrow.textContent = workspace.eyebrow;
  elements["page-title"].textContent = workspace.title;
  elements["page-subtitle"].textContent = workspace.subtitle;
  elements["overview-view"].hidden = key !== "overview";
  elements["finance-view"].hidden = key !== "finance";
  elements["workspace-placeholder"].hidden = key === "overview" || key === "finance";
  elements["placeholder-title"].textContent = workspace.title;
  elements["placeholder-copy"].textContent = "The " + workspace.label.toLowerCase() + " workspace is represented here as a navigation preview. Its detailed screens have not been designed yet.";
  closeWorkspaceMenu();
  renderWorkspaceOptions();
  renderNavigation();
  renderIcons();
}

elements["workspace-toggle"].addEventListener("click", () => {
  const open = elements["workspace-menu"].classList.toggle("open");
  elements["workspace-toggle"].setAttribute("aria-expanded", String(open));
});
document.addEventListener("click", (event) => { if (!event.target.closest(".workspace-wrap")) closeWorkspaceMenu(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") { closeWorkspaceMenu(); closeMobileNavigation(); } });
elements["mobile-menu"].addEventListener("click", () => { elements.sidebar.classList.add("open"); elements.overlay.classList.add("show"); elements["mobile-menu"].setAttribute("aria-expanded", "true"); });
elements.overlay.addEventListener("click", closeMobileNavigation);
switchWorkspace("overview");
