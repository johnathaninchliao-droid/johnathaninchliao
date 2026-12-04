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

test("maps the available question ids to mobile files in local and Pages output", () => {
  const localIndex = loadIndex("data/extracted(各代理生成區)/antigravity_diagram_index.js");
  const pagesIndex = loadIndex("docs/data/extracted/antigravity_diagram_index.js");
  const questionIds = new Set(
    JSON.parse(
      fs.readFileSync(path.join(root, "data/extracted(各代理生成區)/questions.js"), "utf8")
        .replace(/^window\.QUESTION_BANK\s*=\s*/, "")
        .replace(/;\s*$/, "")
    ).questions.map((question) => question.id)
  );

  assert.equal(Object.keys(localIndex).length, 51);
  assert.equal(Object.keys(pagesIndex).length, 51);

  for (let number = 1; number <= 50; number += 1) {
    const currentQuestionId = `${questionFile}#q${number}`;
    const paddedNumber = String(number).padStart(2, "0");
    const currentDiagramPath =
      `data/extracted/antigravity-diagrams/(${paddedNumber})115.4-1.第二科.html`;

    assert.ok(questionIds.has(currentQuestionId));
    assert.equal(
      localIndex[currentQuestionId],
      `data/extracted(各代理生成區)/詳解.圖解(antigravity)手機版/115.4-2.第二科/(${paddedNumber})115.4-1.第二科.html`
    );
    assert.equal(pagesIndex[currentQuestionId], currentDiagramPath);
    assert.ok(fs.existsSync(path.join(root, "docs", currentDiagramPath)));
  }

  const secondSetQuestionId =
    "115年第4-2次初級AI應用規劃師_第二科_生成式AI應用與規劃_公告試題_20260604212719.pdf#q1";
  const secondSetDiagramPath =
    "data/extracted/antigravity-diagrams/(01)115.4-2.第二科.html";
  assert.ok(questionIds.has(secondSetQuestionId));
  assert.equal(
    localIndex[secondSetQuestionId],
    "data/extracted(各代理生成區)/詳解.圖解(antigravity)手機版/115.4-2.第二科/(01)115.4-2.第二科.html"
  );
  assert.equal(pagesIndex[secondSetQuestionId], secondSetDiagramPath);
  assert.ok(fs.existsSync(path.join(root, "docs", secondSetDiagramPath)));
});
