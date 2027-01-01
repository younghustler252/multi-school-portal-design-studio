const workspaces = {
  overview: {
    label: "School overview",
    description: "Cross-school activity and operational summaries",
    icon: "layout-dashboard",
    eyebrow: "SCHOOL MANAGEMENT",
    title: "School overview",
    subtitle: "A consolidated view of school activity, people, academics and finance.",
    groups: [
      ["OVERVIEW", [
        ["layout-dashboard", "Dashboard"],
        ["calendar-days", "Sessions & terms"],
        ["git-branch", "Branches"]
      ]],
      ["PEOPLE", [
        ["users-round", "Students"],
        ["user-round-check", "Guardians"],
        ["graduation-cap", "Staff"]
      ]],
      ["ACADEMICS", [
        ["school", "Classes & subjects"],
        ["clipboard-list", "Enrolment"],
        ["clipboard-check", "Attendance"],
        ["file-pen-line", "Grades"],
        ["file-chart-column", "Report cards"]
      ]],
      ["FINANCE", [
        ["receipt-text", "Fees & invoices"],
        ["credit-card", "Payments"],
        ["wallet", "Accounting & reports"],
        ["receipt", "Expenses"],
        ["banknote", "Payroll"]
      ]],
      ["SCHOOL ADMINISTRATION", [
        ["bell", "Notifications"],
        ["workflow", "Automations"],
        ["scroll-text", "Activity & audit"],
        ["settings", "School settings"],
        ["shield-check", "Roles & permissions"]
      ]]
    ]
  },
  finance: {
    label: "Finance management",
    description: "Fees, collections, accounting, spending and payroll",
    icon: "wallet",
    eyebrow: "SCHOOL MANAGEMENT / FINANCE",
    title: "Finance management",
    subtitle: "Manage receivables, payments, accounting, expenditure and payroll.",
    groups: [
      ["FINANCE OVERVIEW", [
        ["wallet", "Finance dashboard"],
        ["chart-no-axes-combined", "Finance reports"]
      ]],
      ["FEES & RECEIVABLES", [
        ["list-checks", "Fee types & structures"],
        ["percent", "Discount rules"],
        ["file-text", "Invoices"],
        ["calendar-clock", "Instalment plans"],
        ["file-minus", "Adjustments"],
        ["users-round", "Student statements"],
        ["alert-circle", "Ageing & defaulters"],
        ["wallet-cards", "Collections"]
      ]],
      ["PAYMENTS", [
        ["credit-card", "Record payments"],
        ["receipt", "Receipts & allocations"],
        ["hand-coins", "Student credit"],
        ["undo-2", "Refunds"],
        ["landmark", "Gateway settlements"]
      ]],
      ["ACCOUNTING", [
        ["book-open", "Chart of accounts"],
        ["book-text", "Journals & ledger"],
        ["calendar-check", "Accounting periods"],
        ["scale", "Integrity checks"],
        ["arrow-left-right", "Bank reconciliation"]
      ]],
      ["EXPENDITURE & PAYROLL", [
        ["building-2", "Vendors"],
        ["receipt-cent", "Expenses & bills"],
        ["wallet", "Budgets"],
        ["repeat", "Recurring expenses"],
        ["users", "Pay components & profiles"],
        ["calculator", "Payroll runs"],
        ["file-user", "Payslips & loans"],
        ["landmark", "Salary transfers"]
      ]],
      ["FINANCE SETTINGS", [
        ["sliders-horizontal", "Finance policies"]
      ]]
    ]
  },
  academics: {
    label: "Academic management",
    description: "School calendar, classes, attendance and results",
    icon: "graduation-cap",
    eyebrow: "SCHOOL MANAGEMENT / ACADEMICS",
    title: "Academic management",
    subtitle: "Coordinate academic periods, teaching, attendance and student results.",
    groups: [
      ["ACADEMIC CALENDAR", [
        ["calendar-days", "Sessions & terms"]
      ]],
      ["SCHOOL STRUCTURE", [
        ["school", "Classes & sections"],
        ["book-open", "Subjects"],
        ["clipboard-list", "Enrolment & promotion"]
      ]],
      ["DAILY LEARNING", [
        ["clipboard-check", "Attendance"],
        ["users-round", "Teaching assignments"]
      ]],
      ["ASSESSMENT & RESULTS", [
        ["settings-2", "Grading scales"],
        ["file-pen-line", "Mark sheets"],
        ["file-chart-column", "Report cards"]
      ]]
    ]
  },
  people: {
    label: "People management",
    description: "Student, guardian and staff records",
    icon: "users-round",
    eyebrow: "SCHOOL MANAGEMENT / PEOPLE",
    title: "People management",
    subtitle: "Manage student records, family relationships and school staff.",
    groups: [
      ["STUDENT RECORDS", [
        ["users-round", "Student directory"],
        ["user-round-plus", "Admissions"],
        ["file-spreadsheet", "CSV import"],
        ["git-branch", "Branch transfers"],
        ["graduation-cap", "Graduation lifecycle"]
      ]],
      ["FAMILIES", [
        ["user-round-check", "Guardian directory"],
        ["link", "Student relationships"],
        ["mail-plus", "Portal invitations"]
      ]],
      ["STAFF", [
        ["graduation-cap", "Staff directory"],
        ["git-branch", "Branch assignments"],
        ["shield-check", "Portal roles"],
        ["user-round-cog", "Staff lifecycle"]
      ]]
    ]
  },
  operations: {
    label: "School administration",
    description: "Branches, settings, communications and oversight",
    icon: "settings",
    eyebrow: "SCHOOL MANAGEMENT / ADMINISTRATION",
    title: "School administration",
    subtitle: "Configure the school and oversee communication, automation and activity.",
    groups: [
      ["SCHOOL SETUP", [
        ["git-branch", "Branches"],
        ["settings", "School profile & settings"],
        ["credit-card", "Subscription & billing"],
        ["shield-check", "Roles & permissions"]
      ]],
      ["COMMUNICATION", [
        ["bell", "Notifications"],
        ["messages-square", "Message templates"]
      ]],
      ["AUTOMATION", [
        ["workflow", "Automation rules"]
      ]],
      ["OVERSIGHT", [
        ["scroll-text", "Audit activity"]
      ]]
    ]
  }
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
    return '<button class="workspace-option' + (selected ? " selected" : "") + '" data-workspace="' + key + '" type="button"' + (selected ? ' aria-current="true"' : "") + '><i data-lucide="' + workspace.icon + '" aria-hidden="true"></i><span><b>' + workspace.label + '</b><small>' + workspace.description + '</small></span></button>';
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
