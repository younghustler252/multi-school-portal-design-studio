/**
 * SchoolOS navigation preview.
 *
 * The menu structure mirrors apps/web/src/lib/route-access.ts and nav-model.ts
 * from the multi-school-portal refactor/modules branch. Preview profiles are
 * permission-shape examples, not hard-coded product roles.
 */

const navigationProfiles = {
  schoolWideStaff: {
    label: "School-wide staff access",
    note: "Illustrates broad staff permissions (ALL scope).",
    items: [
      { label: "Home", icon: "house", group: null, path: "/home" },
      { label: "Staff", icon: "user-cog", group: "School", path: "/school/staff" },
      { label: "Students", icon: "graduation-cap", group: "School", path: "/school/students" },
      { label: "Guardians", icon: "users-round", group: "School", path: "/school/guardians" },
      { label: "Classes", icon: "layers", group: "School", path: "/school/classes" },
      { label: "Subjects", icon: "book-open", group: "School", path: "/school/subjects" },
      { label: "Attendance", icon: "clipboard-check", group: "School", path: "/school/attendance" },
      { label: "Grades", icon: "file-pen-line", group: "School", path: "/school/grades" },
      { label: "Report cards", icon: "file-chart-column", group: "School", path: "/school/report-cards" },
      { label: "Fees", icon: "receipt-text", group: "School", path: "/school/fees" },
      { label: "Payments", icon: "credit-card", group: "School", path: "/school/payments" },
      { label: "Notifications", icon: "bell", group: "School", path: "/school/notifications" },
      { label: "Announcements", icon: "megaphone", group: "School", path: "/school/announcements" },
      { label: "Settings", icon: "settings", group: "School", path: "/school/settings" },
      { label: "Finance overview", icon: "wallet", group: "Finance", path: "/finance/dashboard" },
      { label: "Overview", icon: "layout-dashboard", group: "Insights", path: "/insights/overview" },
      { label: "Attendance", icon: "chart-no-axes-combined", group: "Insights", path: "/insights/attendance" },
      { label: "Grades", icon: "chart-column", group: "Insights", path: "/insights/grades" }
    ]
  },

  assignedStaff: {
    label: "Assigned staff access",
    note: "Illustrates teaching permissions at ASSIGNED scope. Actual entries depend on the permission set.",
    items: [
      { label: "Home", icon: "house", group: null, path: "/home" },
      { label: "Staff", icon: "user-cog", group: "School", path: "/school/staff" },
      { label: "Students", icon: "graduation-cap", group: "School", path: "/school/students" },
      { label: "Guardians", icon: "users-round", group: "School", path: "/school/guardians" },
      { label: "Classes", icon: "layers", group: "School", path: "/school/classes" },
      { label: "Subjects", icon: "book-open", group: "School", path: "/school/subjects" },
      { label: "Overview", icon: "layout-dashboard", group: "Teaching", path: "/teaching/dashboard" },
      { label: "My classes", icon: "school", group: "Teaching", path: "/teaching/classes" },
      { label: "Attendance", icon: "clipboard-check", group: "Teaching", path: "/teaching/attendance" },
      { label: "Grades", icon: "file-pen-line", group: "Teaching", path: "/teaching/grades" },
      { label: "Report cards", icon: "file-chart-column", group: "Teaching", path: "/teaching/report-cards" }
    ]
  },

  guardian: {
    label: "Guardian access",
    note: "Own linked children and family-visible information.",
    items: [
      { label: "My children", icon: "users-round", group: null, path: "/family/children" },
      { label: "Fees", icon: "receipt-text", group: null, path: "/family/fees" },
      { label: "Payments", icon: "credit-card", group: null, path: "/family/payments" },
      { label: "Report cards", icon: "file-chart-column", group: null, path: "/family/report-cards" },
      { label: "Notifications", icon: "bell", group: null, path: "/family/notifications" }
    ]
  },

  student: {
    label: "Student access",
    note: "Own learning information and published results.",
    items: [
      { label: "Dashboard", icon: "layout-dashboard", group: null, path: "/learning/dashboard" },
      { label: "Attendance", icon: "clipboard-check", group: null, path: "/learning/attendance" },
      { label: "Grades", icon: "file-pen-line", group: null, path: "/learning/grades" },
      { label: "Report cards", icon: "file-chart-column", group: null, path: "/learning/report-cards" },
      { label: "Fees", icon: "receipt-text", group: null, path: "/learning/fees" }
    ]
  }
};

const elements = {
  sidebar: document.getElementById("sidebar"),
  sideNav: document.getElementById("side-nav"),
  overlay: document.getElementById("overlay"),
  mobileMenu: document.getElementById("mobile-menu"),
  profileSelect: document.getElementById("access-preview"),
  profileNote: document.getElementById("access-preview-note"),
  pageTitle: document.getElementById("page-title"),
  pageSubtitle: document.getElementById("page-subtitle"),
  pageEyebrow: document.getElementById("eyebrow"),
  overviewView: document.getElementById("overview-view"),
  financeView: document.getElementById("finance-view"),
  previewView: document.getElementById("navigation-preview"),
  previewTitle: document.getElementById("navigation-preview-title"),
  previewPath: document.getElementById("navigation-preview-path")
};

let currentProfile = "schoolWideStaff";
let activePath = "/home";

function renderIcons() {
  window.lucide?.createIcons();
}

function closeMobileNavigation() {
  elements.sidebar.classList.remove("open");
  elements.overlay.classList.remove("show");
  elements.mobileMenu.setAttribute("aria-expanded", "false");
}

function groupItems(items) {
  const groups = [];
  for (const item of items) {
    const groupName = item.group || "";
    let group = groups.find((entry) => entry.name === groupName);
    if (!group) {
      group = { name: groupName, items: [] };
      groups.push(group);
    }
    group.items.push(item);
  }
  return groups;
}

function renderNavigation() {
  const profile = navigationProfiles[currentProfile];
  const groups = groupItems(profile.items);

  elements.sideNav.innerHTML = groups.map(({ name, items }) => {
    const heading = name
      ? `<div class="group-label">${name}</div>`
      : "";

    const links = items.map((item) => {
      const active = item.path === activePath;
      return `
        <button
          class="nav-item${active ? " active" : ""}"
          type="button"
          data-path="${item.path}"
          aria-current="${active ? "page" : "false"}"
        >
          <i data-lucide="${item.icon}" aria-hidden="true"></i>
          <span>${item.label}</span>
        </button>
      `;
    }).join("");

    return `<section class="group">${heading}${links}</section>`;
  }).join("");

  elements.sideNav.querySelectorAll("[data-path]").forEach((button) => {
    button.addEventListener("click", () => {
      openNavigationPreview(button.dataset.path);
      closeMobileNavigation();
      renderNavigation();
    });
  });

  renderIcons();
}

function openNavigationPreview(path) {
  const profile = navigationProfiles[currentProfile];
  const item = profile.items.find((entry) => entry.path === path);
  if (!item) return;

  activePath = path;
  elements.pageTitle.textContent = item.label;
  elements.pageEyebrow.textContent = item.group
    ? `SCHOOL PORTAL / ${item.group.toUpperCase()}`
    : "SCHOOL PORTAL";
  elements.pageSubtitle.textContent = `Navigation preview for ${item.label.toLowerCase()}.`;

  const isFinanceDashboard = item.path === "/finance/dashboard";
  workspaceContent.hidden = true;
  elements.overviewView.hidden = true;
  elements.financeView.hidden = !isFinanceDashboard;
  elements.previewView.hidden = isFinanceDashboard;
  elements.previewTitle.textContent = item.label;
  elements.previewPath.textContent = item.path;
}

function setAccessProfile(key) {
  if (!Object.prototype.hasOwnProperty.call(navigationProfiles, key)) return;

  currentProfile = key;
  const profile = navigationProfiles[key];

  activePath = profile.items[0].path;
  elements.profileNote.textContent = profile.note;
  elements.pageTitle.textContent = key === "schoolWideStaff"
    ? "School overview"
    : profile.label;
  elements.pageEyebrow.textContent = "ACCESS MODEL PREVIEW";
  elements.pageSubtitle.textContent = profile.note;

  elements.overviewView.hidden = key !== "schoolWideStaff";
  elements.financeView.hidden = true;
  elements.previewView.hidden = true;

  renderNavigation();
}

elements.profileSelect.addEventListener("change", (event) => {
  setAccessProfile(event.target.value);
});

elements.mobileMenu.addEventListener("click", () => {
  elements.sidebar.classList.add("open");
  elements.overlay.classList.add("show");
  elements.mobileMenu.setAttribute("aria-expanded", "true");
});

elements.overlay.addEventListener("click", closeMobileNavigation);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMobileNavigation();
});

setAccessProfile("schoolWideStaff");


/* Account dropdown: anchored to the avatar, never a modal. */
const accountMenu = document.getElementById("profile-dropdown");
const accountWrap = document.getElementById("profile-dropdown-wrap");
const accountTriggers = [
  document.getElementById("profile-trigger"),
  document.getElementById("top-profile-trigger")
];
function toggleAccountMenu(force, anchor = document.getElementById("top-profile-trigger")) {
  const open = typeof force === "boolean" ? force : accountMenu.hidden;
  accountMenu.hidden = !open;
  accountTriggers.forEach((trigger) => trigger.setAttribute("aria-expanded", String(open)));
  if (open && anchor) {
    const rect = anchor.getBoundingClientRect();
    const width = 290;
    const left = Math.max(12, Math.min(window.innerWidth - width - 12, rect.right - width));
    accountWrap.style.left = `${left}px`;
    accountWrap.style.right = "auto";
    accountWrap.style.top = `${Math.min(window.innerHeight - 430, rect.bottom + 10)}px`;
  }
}
accountTriggers.forEach((trigger) => trigger.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleAccountMenu(undefined, trigger);
}));
accountMenu.addEventListener("click", (event) => {
  const action = event.target.closest("[data-account-action]");
  if (!action) return;
  toggleAccountMenu(false);
  if (action.dataset.accountAction === "Settings") setWorkspace("settings");
  else if (action.dataset.accountAction !== "Logout") showWorkspaceMessage(action.dataset.accountAction, "Account area preview");
});
document.addEventListener("click", (event) => {
  if (!accountWrap.contains(event.target) && !accountTriggers.some((trigger) => trigger.contains(event.target))) toggleAccountMenu(false);
});

/* Workspace switcher: independent from the account dropdown and permission preview. */
const workspaceMenu = document.getElementById("workspace-menu");
const workspaceTrigger = document.getElementById("workspace-trigger");
const workspaceContent = document.getElementById("workspace-content");
if (!workspaceMenu || !workspaceTrigger || !workspaceContent) throw new Error("Workspace controls are missing from the prototype markup.");
function toggleWorkspaceMenu(force) {
  const open = typeof force === "boolean" ? force : workspaceMenu.hidden;
  workspaceMenu.hidden = !open;
  workspaceMenu.classList.toggle("open", open);
  workspaceTrigger.classList.toggle("active", open);
  workspaceTrigger.setAttribute("aria-expanded", String(open));
}
workspaceTrigger.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleAccountMenu(false);
  toggleWorkspaceMenu();
});
document.addEventListener("click", (event) => {
  if (!document.getElementById("workspace-dropdown-wrap").contains(event.target)) toggleWorkspaceMenu(false);
});
function showBranchManagement() {
 elements.overviewView.hidden=true; elements.financeView.hidden=true; elements.previewView.hidden=true; workspaceContent.hidden=false;
 workspaceContent.innerHTML=`
 <section class="branch-management">
  <div class="branch-page-heading"><div><p class="eyebrow">SCHOOL SETTINGS / LOCATIONS</p><h2>Branch management</h2><p>Manage your school locations, branch details and operational status.</p></div><button class="button primary" type="button" data-branch-action="add"><i data-lucide="plus"></i> Add branch</button></div>
  <div class="branch-summary-grid"><article class="branch-summary-card"><span>Total branches</span><strong>2</strong><small>Registered school locations</small></article><article class="branch-summary-card"><span>Active branches</span><strong>2</strong><small>Currently available locations</small></article><article class="branch-summary-card"><span>School-wide records</span><strong>Shared</strong><small>Access depends on user permissions</small></article></div>
  <div class="branch-list-panel"><div class="branch-list-heading"><div><h3>School branches</h3><p>Each branch can have its own staff, students and operational records.</p></div><span class="branch-count-pill">2 locations</span></div>
   <article class="branch-management-card"><div class="branch-management-icon"><i data-lucide="building-2"></i></div><div class="branch-management-main"><div class="branch-name-row"><h4>Ikeja · Main campus</h4><span class="status-pill active">Active</span></div><p>Allen Avenue, Ikeja, Lagos</p><div class="branch-meta"><span>42 staff</span><span>680 students</span><span>Opened September 2018</span></div></div><button type="button" data-branch-action="edit" data-branch-id="ikeja">Edit details</button></article>
   <article class="branch-management-card"><div class="branch-management-icon"><i data-lucide="school"></i></div><div class="branch-management-main"><div class="branch-name-row"><h4>Lekki · East campus</h4><span class="status-pill active">Active</span></div><p>Admiralty Way, Lekki, Lagos</p><div class="branch-meta"><span>28 staff</span><span>415 students</span><span>Opened September 2022</span></div></div><button type="button" data-branch-action="edit" data-branch-id="lekki">Edit details</button></article>
  </div>
  <div class="branch-management-bottom"><article class="branch-info-panel"><i data-lucide="shield-check"></i><div><h3>Branch access and data</h3><p>Branch visibility should follow each user's assigned branch access and permissions. Changing campus context here is a UI preview only.</p></div></article><article class="branch-info-panel"><i data-lucide="info"></i><div><h3>Illustrative information</h3><p>Addresses, opening dates and staff/student counts are sample data, not live SchoolOS records.</p></div></article></div>
  <div class="branch-editor" id="branch-editor" hidden><div class="branch-editor-head"><div><h3 id="branch-editor-title">Add a branch</h3><p>Enter the branch details for this school.</p></div><button type="button" data-branch-action="close" aria-label="Close editor">×</button></div><form id="branch-editor-form"><label>Branch name<input name="name" required placeholder="e.g. Yaba · North campus"></label><label>Address<input name="address" required placeholder="Street, area, city"></label><div class="branch-editor-actions"><button type="button" data-branch-action="close">Cancel</button><button type="submit" class="button primary">Save branch preview</button></div></form><small>Prototype only: changes are not saved to SchoolOS.</small></div><div class="branch-feedback" id="branch-feedback" role="status"></div>
 </section>`;
 elements.pageTitle.textContent="Branch management"; elements.pageEyebrow.textContent="SCHOOL SETTINGS"; elements.pageSubtitle.textContent="Manage the locations that make up Greenfield Academy."; renderIcons();
}
function showWorkspaceMessage(title, description) {
  elements.overviewView.hidden = true;
  elements.financeView.hidden = true;
  elements.previewView.hidden = true;
  workspaceContent.hidden = false;
  workspaceContent.innerHTML = `<section class="workspace-placeholder"><div class="workspace-placeholder-icon"><i data-lucide="layers-3"></i></div><p class="eyebrow">SCHOOLOS WORKSPACE</p><h2>${title}</h2><p>${description}</p><div class="workspace-placeholder-note">This workspace is part of the design direction. Detailed screens and data workflows will be designed as separate reviewable prototypes.</div></section>`;
  elements.pageTitle.textContent = title;
  elements.pageEyebrow.textContent = "WORKSPACE";
  elements.pageSubtitle.textContent = description;
  renderIcons();
}
function setWorkspace(key) {
  toggleWorkspaceMenu(false);
  workspaceContent.hidden = true;
  elements.overviewView.hidden = key !== "overview";
  elements.financeView.hidden = key !== "finance";
  elements.previewView.hidden = true;
  const config = {
    overview: ["School overview", "A clear picture of what is happening across your school today."],
    finance: ["Finance", "Fees, billing, collections, payment records and financial operations."],
    people: ["People", "Manage staff, students, guardians and school relationships."],
    academics: ["Academics", "Coordinate classes, subjects, attendance, grades and report cards."],
    settings: ["School settings", "Configure school identity, academic structure, campuses and operational preferences."],
    automations: ["Automations", "Design and monitor school workflows, reminders and recurring operational tasks."],
    insights: ["Insights", "Understand attendance, academic outcomes and school-wide performance."]
  };
  const [title, description] = config[key];
  elements.pageTitle.textContent = title;
  elements.pageEyebrow.textContent = "SCHOOL WORKSPACE";
  elements.pageSubtitle.textContent = description;
  if (key === "settings") showBranchManagement();\n  else if (key !== "overview" && key !== "finance") showWorkspaceMessage(title, description);
  document.querySelectorAll("[data-workspace]").forEach((button) => button.classList.toggle("selected", button.dataset.workspace === key));
}
document.querySelectorAll("[data-workspace]").forEach((button) => button.addEventListener("click", () => setWorkspace(button.dataset.workspace)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    toggleAccountMenu(false);
    toggleWorkspaceMenu(false);
  }
});
window.addEventListener("resize", () => toggleWorkspaceMenu(false));

/* Theme toggle is a working local preview preference. */
const themeButton = document.querySelector('[aria-label="Toggle theme"]');
themeButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("theme-dark");
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  themeButton.innerHTML = isDark
    ? '<i data-lucide="sun" aria-hidden="true"></i>'
    : '<i data-lucide="moon" aria-hidden="true"></i>';
  renderIcons();
});

/* Dashboard shortcuts route to the relevant workspace or contextual preview. */
const dashboardActions = {
  student: ["people", "Students", "Student records, admissions and enrolment."],
  students: ["people", "Students", "Student records, admissions and enrolment."],
  staff: ["people", "Staff", "Staff records, assignments and portal access."],
  finance: ["finance", "Finance", "Fees, invoices, collections, payments and expenses."],
  fees: ["finance", "Fees", "Fee structures, invoices, instalments and outstanding balances."],
  payments: ["finance", "Payments", "Payment recording, allocations, receipts and reversals."],
  expenses: ["finance", "Expenses", "Expense bills, approvals, outgoing payments and budgets."],
  attendance: ["academics", "Attendance", "Class registers, daily marks and attendance summaries."],
  reportcards: ["academics", "Report cards", "Report-card preparation, review, publication and family access."],
  insights: ["insights", "Insights", "School-wide attendance and academic performance."],
  activity: ["settings", "Activity", "A review surface for school activity and administrative updates."]
};
document.querySelectorAll("[data-dashboard-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const [workspace, title, description] = dashboardActions[button.dataset.dashboardAction];
    setWorkspace(workspace);
    if (workspace !== "finance" && workspace !== "overview") showWorkspaceMessage(title, description);
  });
});

document.addEventListener("click",(event)=>{const button=event.target.closest("[data-branch-action]");if(!button)return;const action=button.dataset.branchAction;const editor=document.getElementById("branch-editor");if(action==="add"||action==="edit"){editor.hidden=false;document.getElementById("branch-editor-title").textContent=action==="add"?"Add a branch":"Edit branch details";const form=document.getElementById("branch-editor-form");form.reset();if(action==="edit"){const card=button.closest(".branch-management-card");form.elements.name.value=card.querySelector("h4").textContent;form.elements.address.value=card.querySelector(".branch-management-main > p").textContent;}return;}if(action==="close")editor.hidden=true;});
document.addEventListener("submit",(event)=>{if(event.target.id!=="branch-editor-form")return;event.preventDefault();document.getElementById("branch-feedback").textContent="Branch details captured in this local preview only. No SchoolOS records were changed.";document.getElementById("branch-editor").hidden=true;});
\n/* Local branch selector: sample school with two campus contexts. */
const branchWrap = document.getElementById("branch-switch-wrap");
const branchTrigger = document.getElementById("branch-switch-trigger");
const branchMenu = document.getElementById("branch-switch-menu");
const branchLabel = document.getElementById("active-branch-label");
const branchOptions = [...document.querySelectorAll("[data-branch]")];
const manageBranchesButton = document.getElementById("manage-branches");
function toggleBranchMenu(open) {
  if (!branchMenu || !branchTrigger) return;
  branchMenu.hidden = !open;
  branchMenu.classList.toggle("open", open);
  branchTrigger.setAttribute("aria-expanded", String(open));
}
if (branchTrigger && branchMenu) {
  branchTrigger.addEventListener("click", () => toggleBranchMenu(branchMenu.hidden));
  branchOptions.forEach((option) => option.addEventListener("click", () => {
    const isIkeja = option.dataset.branch === "ikeja";
    branchLabel.textContent = isIkeja ? "Ikeja · Main campus" : "Lekki · East campus";
    branchOptions.forEach((item) => {
      const selected = item === option;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    toggleBranchMenu(false);
  }));
  document.addEventListener("click", (event) => {
    if (branchWrap && !branchWrap.contains(event.target)) toggleBranchMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") toggleBranchMenu(false);
  });
}
if (manageBranchesButton) {
  manageBranchesButton.addEventListener("click", () => {
    toggleBranchMenu(false);
    setWorkspace("settings");
  });
}
