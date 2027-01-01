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


/* Profile controls are interactive in this prototype. */
const profileControls = {
  sidebarTrigger: document.getElementById("profile-trigger"),
  topbarTrigger: document.getElementById("top-profile-trigger"),
  backdrop: document.getElementById("profile-backdrop"),
  close: document.getElementById("profile-close")
};

function setProfileOpen(isOpen) {
  profileControls.backdrop.hidden = !isOpen;
  profileControls.sidebarTrigger.setAttribute("aria-expanded", String(isOpen));
  profileControls.topbarTrigger.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    profileControls.close.focus();
  } else {
    profileControls.sidebarTrigger.focus();
  }
}

profileControls.sidebarTrigger.addEventListener("click", () => setProfileOpen(true));
profileControls.topbarTrigger.addEventListener("click", () => setProfileOpen(true));
profileControls.close.addEventListener("click", () => setProfileOpen(false));

profileControls.backdrop.addEventListener("click", (event) => {
  if (event.target === profileControls.backdrop) setProfileOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !profileControls.backdrop.hidden) {
    setProfileOpen(false);
  }
});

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
