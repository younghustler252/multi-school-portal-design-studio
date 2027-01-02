export function initThemeToggle(renderIcons) {
  const themeButton = document.querySelector('[aria-label="Toggle theme"]');
  if (!themeButton) return;

  themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("theme-dark");
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    themeButton.innerHTML = isDark
      ? '<i data-lucide="sun" aria-hidden="true"></i>'
      : '<i data-lucide="moon" aria-hidden="true"></i>';
    renderIcons();
  });
}
