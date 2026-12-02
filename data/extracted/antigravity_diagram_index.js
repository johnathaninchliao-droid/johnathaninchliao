(function () {
  "use strict";

  const questionFile =
    "115年第4-1次初級AI應用規劃師_第二科_生成式AI應用與規劃_公告試題_20260410164328.pdf";
  const diagrams = {};

  diagrams[`${questionFile}#q1`] =
    "data/extracted/antigravity-diagrams/(01)115.4-1.第二科.html";

  for (let number = 31; number <= 50; number += 1) {
    diagrams[`${questionFile}#q${number}`] =
      `data/extracted/antigravity-diagrams/(${number})115.4-1.第二科.html`;
  }

  window.ANTIGRAVITY_DIAGRAMS = diagrams;
})();
