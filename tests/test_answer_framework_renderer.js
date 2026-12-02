const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

class TestElement {
  constructor(tagName) {
    this.tagName = tagName;
    this.children = [];
    this.style = { setProperty() {} };
  }

  append(...children) {
    this.children.push(...children);
  }

  replaceChildren(...children) {
    this.children = children;
  }

  setAttribute() {}
}

const root = path.join(__dirname, "..");
const context = {
  window: {},
  document: {
    createElement: (tagName) => new TestElement(tagName),
  },
};

vm.runInNewContext(
  fs.readFileSync(path.join(root, "data/extracted/answer_framework_data.js"), "utf8"),
  context
);
vm.runInNewContext(
  fs.readFileSync(path.join(root, "src/answer_framework.js"), "utf8"),
  context
);

function renderText(questionId) {
  const target = new TestElement("div");
  context.window.renderAnswerFramework(questionId, target);

  function collect(node) {
    return `${node.textContent || ""}${node.children.map(collect).join("")}`;
  }

  return collect(target);
}

test("renders each question's own option descriptions and assessment code", () => {
  const questionId = Object.keys(context.window.EXPLANATION_ANSWERS).find((id) =>
    id.endsWith("#q1")
  );
  const data = context.window.EXPLANATION_ANSWERS[questionId];
  const rendered = renderText(questionId);
  const optionLabels = data.incorrect_options_analysis
    .map((option) => option.option)
    .join("/");

  assert.ok(rendered.includes(data.incorrect_options_analysis[0].description));
  assert.ok(rendered.includes(`其他選項 (${optionLabels}) 解析`));
  assert.ok(
    rendered.includes(`${data.exam_info.level} ${data.exam_info.code} 能力評估`)
  );
  assert.ok(!rendered.includes("強化學習模擬環境"));
  assert.ok(!rendered.includes("初級 115.4-1.第二科.(21) 能力評估"));
});

test("uses neutral option labels for a reverse-answer question", () => {
  const questionId = Object.keys(context.window.EXPLANATION_ANSWERS).find((id) =>
    id.endsWith("#q4")
  );
  const rendered = renderText(questionId);

  assert.ok(rendered.includes("【選項】(A)"));
  assert.ok(!rendered.includes("【錯】"));
});

test("retains the specialized AgentKit flow", () => {
  const questionId = Object.keys(context.window.EXPLANATION_ANSWERS).find((id) =>
    id.endsWith("#q21")
  );
  const rendered = renderText(questionId);

  assert.ok(rendered.includes("AgentKit 核心應用流程"));
  assert.ok(rendered.includes("115.4-1.第二科.(21) 能力評估"));
});
