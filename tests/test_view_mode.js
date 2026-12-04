const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");

function runViewMode(savedMode) {
  const storage = new Map(
    savedMode ? [["ai-planner-view-mode", savedMode]] : []
  );
  const button = {
    addEventListener(eventName, listener) {
      this.listener = listener;
    },
    setAttribute() {},
  };
  const viewport = { content: "" };
  const document = {
    documentElement: { dataset: { viewMode: "desktop" } },
    querySelector(selector) {
      return selector === 'meta[name="viewport"]' ? viewport : button;
    },
  };
  const window = {
    localStorage: {
      getItem(key) {
        return storage.get(key) || null;
      },
      setItem(key, value) {
        storage.set(key, value);
      },
    },
  };

  vm.runInNewContext(
    fs.readFileSync(path.join(root, "src/view_mode.js"), "utf8"),
    { document, window }
  );
  return { button, document, storage, viewport };
}

test("defaults to laptop layout and remembers a switch to mobile", () => {
  const page = runViewMode(null);

  assert.equal(page.document.documentElement.dataset.viewMode, "desktop");
  assert.equal(page.viewport.content, "width=1280, initial-scale=1");
  assert.equal(page.button.textContent, "切換為手機版");

  page.button.listener();

  assert.equal(page.document.documentElement.dataset.viewMode, "mobile");
  assert.equal(page.viewport.content, "width=device-width, initial-scale=1");
  assert.equal(page.button.textContent, "切換為筆電版");
  assert.equal(page.storage.get("ai-planner-view-mode"), "mobile");
});

test("restores the saved mobile layout and can switch back to laptop", () => {
  const page = runViewMode("mobile");

  assert.equal(page.document.documentElement.dataset.viewMode, "mobile");
  assert.equal(page.viewport.content, "width=device-width, initial-scale=1");

  page.button.listener();

  assert.equal(page.document.documentElement.dataset.viewMode, "desktop");
  assert.equal(page.viewport.content, "width=1280, initial-scale=1");
  assert.equal(page.storage.get("ai-planner-view-mode"), "desktop");
});

test("local and Pages copies have the same view-mode behavior", () => {
  const sourceScript = fs.readFileSync(
    path.join(root, "src/view_mode.js"),
    "utf8"
  );
  const pagesScript = fs.readFileSync(
    path.join(root, "docs/src/view_mode.js"),
    "utf8"
  );
  assert.equal(sourceScript, pagesScript);
});
