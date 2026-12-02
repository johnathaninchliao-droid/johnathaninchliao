const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const questionFile =
  "115年第4-1次初級AI應用規劃師_第二科_生成式AI應用與規劃_公告試題_20260410164328.pdf";

function loadIndex(relativePath) {
  const context = { window: {} };
  vm.runInNewContext(
    fs.readFileSync(path.join(root, relativePath), "utf8"),
    context
  );
  return context.window.ANTIGRAVITY_DIAGRAMS;
}

test("maps all 50 question ids to padded files in local and Pages output", () => {
  const localIndex = loadIndex("data/extracted/antigravity_diagram_index.js");
  const pagesIndex = loadIndex("docs/data/extracted/antigravity_diagram_index.js");
  const questionIds = new Set(
    JSON.parse(
      fs.readFileSync(path.join(root, "data/extracted/questions.js"), "utf8")
        .replace(/^window\.QUESTION_BANK\s*=\s*/, "")
        .replace(/;\s*$/, "")
    ).questions.map((question) => question.id)
  );

  assert.equal(Object.keys(localIndex).length, 50);
  assert.equal(Object.keys(pagesIndex).length, 50);

  for (let number = 1; number <= 50; number += 1) {
    const currentQuestionId = `${questionFile}#q${number}`;
    const paddedNumber = String(number).padStart(2, "0");
    const currentDiagramPath =
      `data/extracted/antigravity-diagrams/(${paddedNumber})115.4-1.第二科.html`;

    assert.ok(questionIds.has(currentQuestionId));
    assert.equal(localIndex[currentQuestionId], currentDiagramPath);
    assert.equal(pagesIndex[currentQuestionId], currentDiagramPath);
    assert.ok(fs.existsSync(path.join(root, currentDiagramPath)));
    assert.ok(fs.existsSync(path.join(root, "docs", currentDiagramPath)));
    assert.equal(
      fs.readFileSync(path.join(root, currentDiagramPath), "utf8"),
      fs.readFileSync(path.join(root, "docs", currentDiagramPath), "utf8")
    );
  }
});
