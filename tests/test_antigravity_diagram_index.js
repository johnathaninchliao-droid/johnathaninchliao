const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const questionFile =
  "115年第4-1次初級AI應用規劃師_第二科_生成式AI應用與規劃_公告試題_20260410164328.pdf";
const questionId = `${questionFile}#q1`;
const diagramPath = "data/extracted/antigravity-diagrams/(01)115.4-1.第二科.html";

function loadIndex(relativePath) {
  const context = { window: {} };
  vm.runInNewContext(
    fs.readFileSync(path.join(root, relativePath), "utf8"),
    context
  );
  return context.window.ANTIGRAVITY_DIAGRAMS;
}

test("maps q1 to the padded diagram file in local and Pages output", () => {
  const localIndex = loadIndex("data/extracted/antigravity_diagram_index.js");
  const pagesIndex = loadIndex("docs/data/extracted/antigravity_diagram_index.js");

  assert.equal(localIndex[questionId], diagramPath);
  assert.equal(pagesIndex[questionId], diagramPath);
  assert.equal(Object.keys(localIndex).length, 21);
  assert.ok(fs.existsSync(path.join(root, diagramPath)));
  assert.ok(fs.existsSync(path.join(root, "docs", diagramPath)));
  assert.equal(
    fs.readFileSync(path.join(root, diagramPath), "utf8"),
    fs.readFileSync(path.join(root, "docs", diagramPath), "utf8")
  );
});
