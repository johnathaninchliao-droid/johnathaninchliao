// 由核准的結構化 JSON 呈現詳解；各題可依 diagram_layout 使用專屬流程圖。
// 只負責呈現，不修改資料；文字換行交給瀏覽器，避免圖形生成模型的溢出問題。
(function () {
  "use strict";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function box(title, className) {
    const node = el("section", `af-box ${className || ""}`.trim());
    if (title) node.append(el("h4", "af-box-title", title));
    return node;
  }

  function paragraph(parent, text) {
    parent.append(el("p", "af-text", text));
  }

  function dots(parent, items) {
    const list = el("ul", "af-dots");
    (items || []).forEach((item) => {
      const li = el("li", null, item);
      li.style.setProperty("--dot", "•");
      list.append(li);
    });
    parent.append(list);
  }

  function numbered(parent, items) {
    const list = el("ol", "af-numbered");
    (items || []).forEach((item) => list.append(el("li", null, item)));
    parent.append(list);
  }

  function stage(num, name, className) {
    const wrap = el("section", `af-stage ${className || ""}`.trim());
    const head = el("div", "af-stage-head");
    head.append(el("span", "af-stage-num", num));
    head.append(el("strong", "af-stage-name", name));
    wrap.append(head);
    return wrap;
  }

  function subhead(parent, text) {
    parent.append(el("h5", "af-subhead", text));
  }

  function renderHeader(data) {
    const header = el("header", "af-header");
    header.append(el("span", "af-badge", data.exam_info.level));
    const text = el("div", "af-header-text");
    text.append(el("h3", "af-title", data.exam_info.code + " 題目解析與架構圖"));
    text.append(el("p", "af-category", data.exam_info.category));
    header.append(text);
    return header;
  }

  // 欄 1：場景與需求
  function renderScene(data) {
    const s = stage("1", "場景與需求", "af-tone-blue");
    const b = box("");
    subhead(b, "【業務場景與關鍵字】");
    if (data.question_scene.scene_lines) dots(b, data.question_scene.scene_lines);
    b.append(el("div", "af-keyword-line", "Keywords：" + data.question_scene.keywords.join("、")));
    subhead(b, "【痛點與需求】");
    dots(b, data.question_scene.pain_points);
    s.append(b);
    return s;
  }

  // 欄 2：正解（綠）＋錯置選項（紅）
  function renderAnswer(data) {
    const s = stage("2", "正解與錯置選項", "af-tone-green");
    const split = el("div", "af-split");

    const green = box("正解 (" + data.correct_answer.option + ") 最優解答", "af-green");
    subhead(green, "【正解 " + data.correct_answer.option + " 說明】");
    paragraph(green, data.correct_answer.image_text || data.correct_answer.title);

    const optionLabels = data.incorrect_options_analysis
      .map((option) => option.option)
      .join("/");
    const red = box(`其他選項 (${optionLabels}) 解析`, "af-red");
    data.incorrect_options_analysis.forEach((option) => {
      const item = el("div", "af-option");
      item.append(el("strong", "af-option-label", `【選項】(${option.option})`));
      item.append(el("span", "af-option-title", option.description));
      item.append(el("span", "af-option-reason", option.reason.replace(/^錯誤：/, "")));
      red.append(item);
    });

    split.append(green, red);
    s.append(split);
    return s;
  }

  // 欄 3：推論與原理
  function renderReasoning(data) {
    const s = stage("3", "推論與原理", "af-tone-violet");
    const b = box(data.reasoning.title);
    subhead(b, "【Agent 核心三要素】");
    numbered(b, data.reasoning.core_elements);
    subhead(b, "【開發者賦能】");
    paragraph(b, data.reasoning.developer_empowerment);
    s.append(b);
    return s;
  }

  // 欄 4：營運與交付
  function renderDelivery(data) {
    const s = stage("4", "營運與交付", "af-tone-blue");
    const b = box(data.delivery.title);
    subhead(b, "【敏捷 Agent 交付】");
    dots(b, data.delivery.agile_items);
    subhead(b, "【結論】");
    const conclusion = el("p", "af-conclusion", data.delivery.conclusion);
    b.append(conclusion);
    s.append(b);
    return s;
  }

  function renderProcess(data) {
    const flow = el("div", "af-process-flow");
    (data.priority_steps || []).forEach((text, index) => {
      const step = el("section", "af-process-step");
      step.append(el("span", "af-process-number", `0${index + 1}`));
      step.append(el("p", "af-process-text", text));
      flow.append(step);
      if (index < data.priority_steps.length - 1) {
        flow.append(el("span", "af-process-arrow", "→"));
      }
    });
    return flow;
  }

  function renderFeedbackLoop(data) {
    const loop = data.feedback_loop;
    const figure = el("aside", "af-loop-figure");
    if (!loop) return figure;
    figure.setAttribute("role", "img");
    figure.setAttribute(
      "aria-label",
      `${loop.label}：Step ${loop.from} 回到 Step ${loop.to}`
    );
    figure.append(el("strong", "af-loop-title", loop.label));
    const arrow = el("span", "af-loop-arrow");
    arrow.setAttribute("aria-hidden", "true");
    figure.append(arrow);
    figure.append(el("span", "af-loop-caption", `Step ${loop.from} → Step ${loop.to}`));
    return figure;
  }

  function renderLegacySteps(data) {
    const s = el("section", "af-stage af-tone-amber af-steps-stage");
    const head = el("div", "af-stage-head");
    head.append(el("span", "af-stage-num", "5"));
    head.append(el("strong", "af-stage-name", "最優先步驟"));
    s.append(head);

    const b = el("div", "af-steps-box");
    (data.priority_steps || []).forEach((text, index) => {
      const step = el("div", "af-step");
      step.append(el("span", "af-step-label", `Step ${index + 1}`));
      step.append(el("span", "af-step-text", text));
      b.append(step);
      if (index < data.priority_steps.length - 1) {
        b.append(el("div", "af-step-arrow", "↓"));
      }
    });
    const loop = data.feedback_loop;
    if (loop) {
      b.append(
        el("div", "af-loop-note", `↺ ${loop.label}：Step ${loop.from} → Step ${loop.to}`)
      );
    }
    s.append(b);
    return s;
  }

  // 下方三塊
  function renderFooter(data) {
    const footer = el("div", "af-footer");

    const left = box(
      `${data.exam_info.level} ${data.exam_info.code} 能力評估`,
      "af-foot-left"
    );
    left.append(el("span", "af-level", "【初級】能力檢定範疇"));
    paragraph(left, "考題編號：" + data.exam_info.code);
    paragraph(left, "評估理由：" + data.difficulty_reason);

    const middle = box("題目設計目的與確定關鍵字", "af-foot-mid");
    paragraph(middle, "題目目的：" + data.exam_motive);
    middle.append(el("div", "af-keyword-line", "確定關鍵字：" + data.exam_motive_keywords.join(" ")));

    const right = box("發明者（年份）與權威技術標準", "af-foot-right");
    subhead(right, "理論發明者與權威技術標準");
    dots(right, data.historical_and_standards.inventors);
    paragraph(right, "設計目的：" + data.historical_and_standards.design_purpose);
    subhead(right, "來源依據");
    (data.source_notes || []).forEach((note) => {
      const item = el("div", "af-source");
      item.append(el("strong", "af-source-name", note.source));
      const meta = el("span", "af-source-meta", ` ${note.published || ""} ／ 查核 ${note.verified_on || ""}`);
      item.append(meta);
      if (note.url) {
        const link = el("a", "af-source-link", "開啟來源 ↗");
        link.href = note.url;
        link.target = "_blank";
        link.rel = "noopener";
        item.append(link);
      }
      right.append(item);
    });

    footer.append(left, middle, right);
    return footer;
  }

  function renderAnswerFramework(questionId, target) {
    if (!target) return;
    target.replaceChildren();
    const data = (window.EXPLANATION_ANSWERS || {})[questionId];
    if (!data) return;

    const root = el("article", "answer-framework");
    root.append(renderHeader(data));

    if (data.diagram_layout === "four_step_feedback_loop") {
      const process = el("section", "af-process");
      process.append(el("h4", "af-process-heading", "AgentKit 核心應用流程"));
      const processLayout = el("div", "af-process-layout");
      processLayout.append(renderProcess(data), renderFeedbackLoop(data));
      process.append(processLayout);
      root.append(process);

      const explanation = el("div", "af-explanation-grid");
      [renderScene(data), renderAnswer(data), renderReasoning(data), renderDelivery(data)]
        .forEach((section) => explanation.append(section));
      root.append(explanation);
    } else {
      const flow = el("div", "af-flow");
      const stages = [
        renderScene(data),
        renderAnswer(data),
        renderReasoning(data),
        renderDelivery(data),
        renderLegacySteps(data),
      ];
      stages.forEach((stage, index) => {
        flow.append(stage);
        if (index < stages.length - 1) {
          flow.append(el("div", "af-arrow", index === 3 ? "⇒" : "→"));
        }
      });
      root.append(flow);
    }
    root.append(renderFooter(data));
    target.append(root);
  }

  window.renderAnswerFramework = renderAnswerFramework;
})();
