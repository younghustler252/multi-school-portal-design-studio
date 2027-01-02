import { navigationProfiles } from "./data/navigation-profiles.js";
import { renderBranchManagement, initBranchManagement } from "./pages/branch-management.js";
import { initAccountMenu } from "./components/account-menu.js";
import { initThemeToggle } from "./components/theme-toggle.js";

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
  previewPath: document.getElementById("navigation-preview-path"),
  workspaceLauncher: document.getElementById("workspace-launcher"),
  workspaceTrigger: document.getElementById("workspace-launcher-trigger"),
  workspaceMenu: document.getElementById("workspace-launcher-menu")
};

const workspaceContent = document.getElementById("workspace-content");
const headingTools = document.querySelector(".heading-tools");

let currentProfile = "schoolWideStaff";
let activePath = "/home";
let currentWorkspace = "overview";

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
  const workspaceRoutes = { overview:["/home"], academics:["/school/classes","/school/subjects","/school/attendance","/school/grades","/school/report-cards","/teaching/dashboard","/teaching/classes","/teaching/attendance","/teaching/grades","/teaching/report-cards"], people:["/school/staff","/school/students","/school/guardians"], finance:["/finance/dashboard","/school/fees","/school/payments"], operations:["/school/notifications","/school/announcements"], insights:["/insights/overview","/insights/attendance","/insights/grades"], administration:["/school/settings"] };
  const visibleItems = profile.items.filter((item) => workspaceRoutes[currentWorkspace]?.includes(item.path));
  const groups = groupItems(visibleItems);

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
  headingTools.hidden = false;
  elements.pageTitle.textContent = item.label;
  elements.pageEyebrow.textContent = item.group
    ? `SCHOOL PORTAL / ${item.group.toUpperCase()}`
    : "SCHOOL PORTAL";
  elements.pageSubtitle.textContent = item.path === "/finance/dashboard" ? "Manage school income, billing, collections and expenditure." : `Manage ${item.label.toLowerCase()} across the school.`;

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
  currentWorkspace = "overview";
  headingTools.hidden = false;
  workspaceContent.hidden = true;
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


/* Main content target for workspace and settings previews. */
initAccountMenu({
  setWorkspace,
  showWorkspaceMessage
});
initBranchManagement(workspaceContent, renderIcons);

function showBranchManagement() {
  elements.overviewView.hidden = true;
  elements.financeView.hidden = true;
  elements.previewView.hidden = true;
  workspaceContent.hidden = false;
  headingTools.hidden = true;
  elements.pageTitle.textContent = "Branch management";
  elements.pageEyebrow.textContent = "SCHOOL SETTINGS / LOCATIONS";
  elements.pageSubtitle.textContent = "Manage your school locations, branch details and operational status.";
  renderBranchManagement(workspaceContent, renderIcons);
}
function showWorkspaceMessage(title, description) {
  headingTools.hidden = false;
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
  if (key === "settings") key = "administration";
  const config={overview:["School overview","A clear picture of what is happening across your school today.","/home"],academics:["Academics","Coordinate classes, subjects, attendance, grades and report cards.","/school/classes"],people:["People & HR","Manage staff records, employee access and people operations.","/school/staff"],finance:["Finance overview","Manage school income, billing, collections and expenditure.","/finance/dashboard"],operations:["School operations","Coordinate school calendar, events, announcements and operational notices.",null],insights:["Insights","Understand attendance, academic outcomes and school-wide performance.","/insights/overview"],administration:["Administration","Configure school identity, branches, roles and operational preferences.","/school/settings"]};
  if(!config[key])return;currentWorkspace=key;const[title,description,firstPath]=config[key];activePath=firstPath||"";
  headingTools.hidden=key==="operations";workspaceContent.hidden=true;elements.overviewView.hidden=key!=="overview";elements.financeView.hidden=key!=="finance";elements.previewView.hidden=true;
  elements.pageTitle.textContent=title;elements.pageEyebrow.textContent="SCHOOL WORKSPACE";elements.pageSubtitle.textContent=description;
  if(key==="administration")showBranchManagement();
  else if(key==="operations")showWorkspaceMessage("School calendar & events","A shared school calendar for academic dates, events, holidays and important notices. Calendar and event management remain design placeholders pending frontend route verification.");
  else if(key==="people")showWorkspaceMessage("People & HR","Staff directory and employee records are represented in the current SchoolOS source. Payroll capabilities exist in the backend inventory; detailed HR and payroll screens remain to be designed and checked against available web routes.");
  else if(key==="academics")showWorkspaceMessage("Academic workspace","Classes, subjects, attendance, grades and report cards. Choose an available destination from the sidebar.");
  else if(key==="insights")showWorkspaceMessage("Insights","School-wide attendance and academic performance. Choose an available destination from the sidebar.");
  else if(key==="finance"){workspaceContent.hidden=true;elements.financeView.hidden=false;}
  if(firstPath)renderNavigation();else elements.sideNav.innerHTML="";
  elements.workspaceMenu?.querySelectorAll("[data-workspace]").forEach(button=>{const selected=button.dataset.workspace===key;button.classList.toggle("selected",selected);if(selected)button.setAttribute("aria-current","true");else button.removeAttribute("aria-current");});closeWorkspaceMenu();
}
document.querySelectorAll("[data-workspace]").forEach((button) => button.addEventListener("click", () => setWorkspace(button.dataset.workspace)));
function closeWorkspaceMenu(){if(!elements.workspaceMenu||!elements.workspaceTrigger)return;elements.workspaceMenu.hidden=true;elements.workspaceTrigger.setAttribute("aria-expanded","false");}
if(elements.workspaceTrigger&&elements.workspaceMenu){elements.workspaceTrigger.addEventListener("click",()=>{const open=elements.workspaceMenu.hidden;elements.workspaceMenu.hidden=!open;elements.workspaceTrigger.setAttribute("aria-expanded",String(open));});document.addEventListener("click",event=>{if(elements.workspaceLauncher&&!elements.workspaceLauncher.contains(event.target))closeWorkspaceMenu();});document.addEventListener("keydown",event=>{if(event.key==="Escape")closeWorkspaceMenu();});}
/* Theme preference is isolated in its own component module. */
initThemeToggle(renderIcons);

/* Finance overview actions open their dedicated design placeholders. */
const financeActions = {
  outstanding: ["Outstanding fees", "Review unpaid student balances and follow-up status."],
  invoices: ["Invoices & receipts", "Create, issue, track and review family billing records."],
  "fee-structures": ["Fee structures", "Configure charges by class, academic year and term."],
  payments: ["Payment records", "Review payment entries, allocations, receipts and reversals."],
  expenses: ["Expenses", "Record, review and categorise school expenditure."],
  reconciliation: ["Payment reconciliation", "Match payment provider or bank records against SchoolOS payment entries."],
  reports: ["Financial reports", "Review collections, outstanding balances and expenditure reports."]
};
document.querySelectorAll("[data-finance-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const [title, description] = financeActions[button.dataset.financeAction];
    showWorkspaceMessage(title, description);
  });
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


/* Local branch selector: sample school with two campus contexts. */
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
