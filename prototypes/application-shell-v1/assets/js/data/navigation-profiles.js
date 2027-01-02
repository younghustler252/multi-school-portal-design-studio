/**
 * SchoolOS navigation preview.
 *
 * The menu structure mirrors apps/web/src/lib/route-access.ts and nav-model.ts
 * from the multi-school-portal refactor/modules branch. Preview profiles are
 * permission-shape examples, not hard-coded product roles.
 */

export const navigationProfiles = {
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
