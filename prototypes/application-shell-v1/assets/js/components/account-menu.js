export function initAccountMenu({ setWorkspace, showWorkspaceMessage }) {
  const accountMenu = document.getElementById("profile-dropdown");
  const accountWrap = document.getElementById("profile-dropdown-wrap");
  const accountTriggers = [
    document.getElementById("profile-trigger"),
    document.getElementById("top-profile-trigger")
  ].filter(Boolean);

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
      accountWrap.style.top = `${Math.max(12, Math.min(window.innerHeight - 430, rect.bottom + 10))}px`;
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
    else if (action.dataset.accountAction !== "Logout") {
      showWorkspaceMessage(action.dataset.accountAction, "Account area preview");
    }
  });
  document.addEventListener("click", (event) => {
    if (!accountWrap.contains(event.target) &&
        !accountTriggers.some((trigger) => trigger.contains(event.target))) {
      toggleAccountMenu(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") toggleAccountMenu(false);
  });
}
