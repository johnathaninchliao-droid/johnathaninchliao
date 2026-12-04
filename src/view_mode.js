(function () {
  "use strict";

  const storageKey = "ai-planner-view-mode";
  const viewport = document.querySelector('meta[name="viewport"]');
  const button = document.querySelector("[data-view-mode-toggle]");

  function applyMode(mode, persist) {
    document.documentElement.dataset.viewMode = mode;
    viewport.content =
      mode === "desktop"
        ? "width=1280, initial-scale=1"
        : "width=device-width, initial-scale=1";
    button.textContent =
      mode === "desktop" ? "切換為手機版" : "切換為筆電版";
    button.setAttribute(
      "aria-label",
      mode === "desktop" ? "切換為手機版" : "切換為筆電版"
    );
    if (persist) {
      window.localStorage.setItem(storageKey, mode);
    }
  }

  const savedMode = window.localStorage.getItem(storageKey);
  applyMode(savedMode === "mobile" ? "mobile" : "desktop", false);
  button.addEventListener("click", function () {
    const nextMode =
      document.documentElement.dataset.viewMode === "desktop"
        ? "mobile"
        : "desktop";
    applyMode(nextMode, true);
  });
})();
